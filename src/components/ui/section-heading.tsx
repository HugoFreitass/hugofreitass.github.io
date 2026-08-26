import { Reveal } from "./reveal";

type SectionHeadingProps = {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
};

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  className = "",
}: SectionHeadingProps) {
  return (
    <Reveal className={`section-heading ${className}`}>
      <div className="section-signature" aria-hidden="true">
        <span>{index}</span>
        <span>{eyebrow}</span>
        <span className="section-signature__line" />
      </div>
      <div className="section-heading__copy">
        <h2>{title}</h2>
        {description ? <p>{description}</p> : null}
      </div>
    </Reveal>
  );
}
