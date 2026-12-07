import { createFileRoute } from "@tanstack/react-router";
import { FinalCta, PageHero, ServiceList } from "@/components/page-elements";
import { SectionHeading } from "@/components/section-heading";
import { capabilities } from "@/content/site";

export const Route = createFileRoute("/services")({
  head: () => ({ meta: [{ title: "Interior Contracting Services Kochi | COCHIN INTERIOR" }, { name: "description", content: "Interior contracting, turnkey interiors, renovation, finishes, carpentry and maintenance services in Kochi and Kerala." }, { property: "og:title", content: "Services | COCHIN INTERIOR" }, { property: "og:description", content: "A complete, clearly organised scope for residential and commercial interiors." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }], links: [{ rel: "canonical", href: "https://cochininterior.in/services" }] }),
  component: ServicesPage,
});

function ServicesPage() { return <><PageHero eyebrow="Services / Complete scope" title="DESIGNED WITH PURPOSE. EXECUTED WITH PRECISION." copy="Interior contracting, turnkey execution, renovation, finishes and related works—coordinated around the practical needs of your space." /><section className="section route-services"><ServiceList /></section><section className="section"><SectionHeading eyebrow="Core capabilities" title="ONE SCOPE. MANY MOVING PARTS." /><div className="quality-grid">{capabilities.map((item) => <article className="quality-item" key={item.number}><span>{item.number}</span><h3>{item.title}</h3><p>{item.description}</p></article>)}</div></section><FinalCta /></>; }
