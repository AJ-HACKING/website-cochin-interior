import { cn } from "@/lib/utils";

export function SectionHeading({ eyebrow, title, copy, light = false, className }: { eyebrow?: string; title: string; copy?: string; light?: boolean; className?: string }) {
  return (
    <div className={cn("section-heading", light && "section-heading-light", className)}>
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <h2>{title}</h2>
      {copy ? <p className="section-copy">{copy}</p> : null}
    </div>
  );
}
