import { Redis } from "@upstash/redis";
import { Ratelimit } from "@upstash/ratelimit";

const redis = Redis.fromEnv();

const ratelimit = new Ratelimit({
  redis,
limiter: Ratelimit.slidingWindow(5, "10 m"),
prefix: "portfolio:contact",
});

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const MAX_BODY_SIZE = 8192; // 8 KB

type ContactPayload = {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
  website?: unknown;
};

function text(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

export async function POST(request: Request) {
  // Identify the client IP.
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip");

  if (!ip) {
    return Response.json(
      { error: "Unable to process your request. Please try again later." },
      { status: 503 },
    );
  }

  // Apply rate limiting: 5 requests per IP every 10 minutes.
  try {
    const { success, reset } = await ratelimit.limit(ip);

    if (!success) {
      return Response.json(
        { error: "Too many messages. Please try again in a few minutes." },
        {
          status: 429,
          headers: {
            "Retry-After": String(
              Math.max(1, Math.ceil((reset - Date.now()) / 1000)),
            ),
          },
        },
      );
    }
  } catch {
    return Response.json(
      {
        error:
          "The contact service is temporarily unavailable. Please try again later.",
      },
      { status: 503 },
    );
  }
  // Check the declared request body size.
  const contentLength = request.headers.get("content-length");

  if (contentLength) {
    const bodySize = Number(contentLength);

    if (
      !Number.isSafeInteger(bodySize) ||
      bodySize < 0 ||
      bodySize > MAX_BODY_SIZE
    ) {
      return Response.json(
        { error: "Request body is too large." },
        { status: 413 },
      );
    }
  }

  // Read and check the actual request body size before parsing JSON.
  let payload: ContactPayload;

  try {
    const rawBody = await request.text();

    if (new TextEncoder().encode(rawBody).byteLength > MAX_BODY_SIZE) {
      return Response.json(
        { error: "Request body is too large." },
        { status: 413 },
      );
    }

    const body: unknown = JSON.parse(rawBody);

    if (
      typeof body !== "object" ||
      body === null ||
      Array.isArray(body)
    ) {
      return Response.json(
        { error: "Please submit a valid message." },
        { status: 400 },
      );
    }

    payload = body as ContactPayload;
  } catch {
    return Response.json(
      { error: "Please submit a valid message." },
      { status: 400 },
    );
  }

  // Quietly reject bot submissions caught by the honeypot.
  if (text(payload.website)) {
    return Response.json(
      { error: "Unable to submit this message." },
      { status: 400 },
    );
  }

  const name = text(payload.name).replace(/[\r\n]+/g, " ");
  const email = text(payload.email);
  const subject = text(payload.subject).replace(/[\r\n]+/g, " ");
  const message = text(payload.message);

  // Validate name.
  if (name.length < 2 || name.length > 100) {
    return Response.json(
      { error: "Please enter a name between 2 and 100 characters." },
      { status: 400 },
    );
  }

  // Validate email.
  if (email.length > 254 || !emailPattern.test(email)) {
    return Response.json(
      { error: "Please enter a valid email address." },
      { status: 400 },
    );
  }

  // Validate subject.
  if (subject.length < 3 || subject.length > 150) {
    return Response.json(
      { error: "Please enter a subject between 3 and 150 characters." },
      { status: 400 },
    );
  }

  // Validate message.
  if (message.length < 10 || message.length > 5000) {
    return Response.json(
      { error: "Your message must be between 10 and 5,000 characters." },
      { status: 400 },
    );
  }

  // Load email configuration.
  const apiKey = process.env.RESEND_API_KEY;
  const recipient = process.env.CONTACT_TO_EMAIL;
  const sender = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !recipient || !sender) {
    return Response.json(
      {
        error:
          "The contact form isn't connected to email yet. Please use the email link to get in touch.",
      },
      { status: 503 },
    );
  }

  // Send email through Resend.
  try {
    const resendResponse = await fetch(
      "https://api.resend.com/emails",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: sender,
          to: [recipient],
          reply_to: [email],
          subject: `[Portfolio] ${subject}`,
          text: `New message from your portfolio contact form.

Name: ${name}
Email: ${email}
Subject: ${subject}

${message}`,
        }),
        cache: "no-store",
        signal: AbortSignal.timeout(10_000),
      },
    );

    if (!resendResponse.ok) {
      return Response.json(
        {
          error:
            "The email service couldn't deliver your message. Please try again or email me directly.",
        },
        { status: 502 },
      );
    }

    return Response.json({
      message:
        "Your message was sent successfully. Thank you for reaching out.",
    });
  } catch {
    return Response.json(
      {
        error:
          "The email service is temporarily unavailable. Please try again or email me directly.",
      },
      { status: 502 },
    );
  }
}