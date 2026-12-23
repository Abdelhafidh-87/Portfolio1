module.exports = [
"[externals]/crypto [external] (crypto, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/runtime-reacts.external.js [external] (next/dist/server/runtime-reacts.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/runtime-reacts.external.js", () => require("next/dist/server/runtime-reacts.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/node:stream [external] (node:stream, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:stream", () => require("node:stream"));

module.exports = mod;
}),
"[externals]/path [external] (path, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("path", () => require("path"));

module.exports = mod;
}),
"[project]/src/app/api/contact/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "POST",
    ()=>POST
]);
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
function text(value) {
    return typeof value === "string" ? value.trim() : "";
}
async function POST(request) {
    let payload;
    try {
        payload = await request.json();
    } catch  {
        return Response.json({
            error: "Please submit a valid message."
        }, {
            status: 400
        });
    }
    // Quietly reject bot submissions caught by the visually-hidden honeypot.
    if (text(payload.website)) {
        return Response.json({
            error: "Unable to submit this message."
        }, {
            status: 400
        });
    }
    const name = text(payload.name).replace(/[\r\n]+/g, " ");
    const email = text(payload.email);
    const subject = text(payload.subject).replace(/[\r\n]+/g, " ");
    const message = text(payload.message);
    const formStartedAt = typeof payload.formStartedAt === "number" ? payload.formStartedAt : 0;
    const elapsed = Date.now() - formStartedAt;
    if (name.length < 2 || name.length > 100) {
        return Response.json({
            error: "Please enter a name between 2 and 100 characters."
        }, {
            status: 400
        });
    }
    if (email.length > 254 || !emailPattern.test(email)) {
        return Response.json({
            error: "Please enter a valid email address."
        }, {
            status: 400
        });
    }
    if (subject.length < 3 || subject.length > 150) {
        return Response.json({
            error: "Please enter a subject between 3 and 150 characters."
        }, {
            status: 400
        });
    }
    if (message.length < 10 || message.length > 5000) {
        return Response.json({
            error: "Your message must be between 10 and 5,000 characters."
        }, {
            status: 400
        });
    }
    if (!Number.isFinite(formStartedAt) || elapsed < 1800 || elapsed > 60 * 60 * 1000) {
        return Response.json({
            error: "Please take a moment to review your message, then try again."
        }, {
            status: 400
        });
    }
    const apiKey = process.env.RESEND_API_KEY;
    const recipient = process.env.CONTACT_TO_EMAIL;
    const sender = process.env.CONTACT_FROM_EMAIL;
    if (!apiKey || !recipient || !sender) {
        return Response.json({
            error: "The contact form isn't connected to email yet. Please use the email link to get in touch."
        }, {
            status: 503
        });
    }
    try {
        const resendResponse = await fetch("https://api.resend.com/emails", {
            method: "POST",
            headers: {
                Authorization: `Bearer ${apiKey}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                from: sender,
                to: [
                    recipient
                ],
                reply_to: [
                    email
                ],
                subject: `[Portfolio] ${subject}`,
                text: `New message from your portfolio contact form.\n\nName: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`
            }),
            cache: "no-store",
            signal: AbortSignal.timeout(10_000)
        });
        if (!resendResponse.ok) {
            return Response.json({
                error: "The email service couldn't deliver your message. Please try again or email me directly."
            }, {
                status: 502
            });
        }
        return Response.json({
            message: "Your message was sent successfully. Thank you for reaching out."
        });
    } catch  {
        return Response.json({
            error: "The email service is temporarily unavailable. Please try again or email me directly."
        }, {
            status: 502
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__0t_qja0rd5wyc._.js.map