import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { BeforeAfterSlider } from "@/components/before-after";
import { beforeAfterItems, inspirationItems, projects, serviceGroups } from "@/content/site";

export function PageHero({ eyebrow, title, copy }: { eyebrow: string; title: string; copy: string }) {
  return <section className="page-hero"><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p>{copy}</p></section>;
}

export function ServiceList() {
  return <div className="service-list">{serviceGroups.map((group, index) => <article className="service-group" key={group.title}><p className="service-index">0{index + 1}</p><div><h3>{group.title}</h3><ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul></div></article>)}</div>;
}

/** Genuine COCHIN INTERIOR work only. Shows truthful placeholder while `projects` is empty. */
export function ProjectPlaceholder({ compact = false }: { compact?: boolean }) {
  if (projects.length > 0) return <ProjectGrid limit={compact ? 3 : undefined} />;
  return <div className={compact ? "work-placeholder compact" : "work-placeholder"}><span>PROJECT ARCHIVE / IN PREPARATION</span><h3>SELECTED WORK,<br />CAREFULLY DOCUMENTED.</h3><p>Genuine COCHIN INTERIOR project photography and details will be presented here as they are prepared for publication.</p></div>;
}

function ProjectGrid({ limit }: { limit?: number | undefined }) {
  const list = limit ? projects.slice(0, limit) : projects;
  return <div className="project-grid">{list.map((p) => { const cover = p.images[0]; return <article key={p.slug} className="project-card">{cover && <img src={cover.src} alt={cover.alt} width="1400" height="933" loading="lazy" />}<div><p className="eyebrow">{[p.projectType, p.location].filter(Boolean).join(" / ")}</p><h3>{p.title}</h3>{p.description && <p>{p.description}</p>}{p.tags && p.tags.length > 0 && <ul>{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>}</div></article>; })}</div>;
}

export function BeforeAfterSection() {
  const items = beforeAfterItems;
  if (items.length === 0) return null;
  const hasReference = items.some((i) => i.isReference);
  return (
    <section className="section ba-section" aria-labelledby="ba-heading">
      <div className="section-heading"><div><p className="eyebrow">Before / After · How a space can be transformed</p><h2 id="ba-heading">BEFORE. AFTER. TRANSFORMED.</h2></div><p>See how thoughtful planning, skilled execution and attention to detail can transform an existing space.{hasReference && " The comparison shown is an illustrative reference, not a completed COCHIN INTERIOR project."}</p></div>
      <div className="ba-list">{items.map((item) => <BeforeAfterSlider key={item.id} item={item} />)}</div>
    </section>
  );
}

export function InspirationStrip() {
  const picks = [inspirationItems[1], inspirationItems[6], inspirationItems[9]].filter((i): i is (typeof inspirationItems)[number] => Boolean(i));
  return <div className="inspiration-strip">{picks.map((item) => <figure key={item.number}><img src={item.image} alt={`${item.alt} — inspiration reference`} width="1400" height="933" loading="lazy" /><figcaption><span>{item.number}</span>{item.title}</figcaption></figure>)}</div>;
}

export function FinalCta() {
  return <section className="final-cta"><p className="eyebrow">Start a conversation</p><h2>LET&apos;S BUILD<br /><em>YOUR SPACE.</em></h2><div className="button-row"><Button asChild variant="gold" size="brand"><Link to="/contact">Start a project <span aria-hidden="true">↗</span></Link></Button><Button asChild variant="light" size="brand"><a href="tel:+919895182659">Call <span aria-hidden="true">↗</span></a></Button><Button asChild variant="light" size="brand"><a href="https://wa.me/919895182659">WhatsApp <span aria-hidden="true">↗</span></a></Button></div></section>;
}
