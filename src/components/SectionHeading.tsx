import { Reveal } from "@/components/Reveal";

type SectionHeadingProps = {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  id?: string;
};

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  align = "left",
  id,
}: SectionHeadingProps) {
  return (
    <Reveal className={`section-heading ${align === "center" ? "section-heading--center" : ""}`}>
      <div className="section-kicker">
        <span className="section-kicker__index">{index}</span>
        <span className="section-kicker__line" aria-hidden="true" />
        <span>{eyebrow}</span>
      </div>
      <h2 id={id} className="section-title">{title}</h2>
      {description ? <p className="section-description">{description}</p> : null}
    </Reveal>
  );
}
