import { createFileRoute } from "@tanstack/react-router";
import { FinalCta, PageHero } from "@/components/page-elements";

const qualityItems = [
  { title: "Material selection", copy: "Materials are considered in relation to use, appearance, maintenance and the wider scope of the space." },
  { title: "Workmanship", copy: "Execution quality depends on careful setting out, coordinated trades and attention at every practical junction." },
  { title: "Finishing", copy: "The final impression is shaped by alignment, edges, transitions and the consistency of visible details." },
  { title: "Coordination", copy: "Interior work brings together multiple materials and activities. A coordinated sequence helps those parts meet more clearly." },
  { title: "Durability", copy: "Choices should respond to how the space will be used, helping the finished work remain practical over time." },
  { title: "Attention to detail", copy: "Small decisions—from interfaces to hardware positions—contribute to how complete and considered a space feels." },
] as const;

export const Route = createFileRoute("/materials-quality")({
  head: () => ({ meta: [{ title: "Materials & Interior Execution Quality | COCHIN INTERIOR" }, { name: "description", content: "COCHIN INTERIOR's approach to material selection, workmanship, finishing, coordination, durability and detail." }, { property: "og:title", content: "Materials & Quality | COCHIN INTERIOR" }, { property: "og:description", content: "What goes into a space matters—from material choices to execution details." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }], links: [{ rel: "canonical", href: "https://cochininterior.in/materials-quality" }] }),
  component: MaterialsPage,
});

function MaterialsPage() { return <><PageHero eyebrow="Materials & quality" title="WHAT GOES INTO A SPACE MATTERS." copy="Material choices, workmanship, finishing and coordination influence not only how a space looks, but how it performs in everyday use." /><section className="section"><div className="intro-grid"><p className="eyebrow">Space matters</p><div className="prose"><h2>QUALITY IS BUILT THROUGH THE WHOLE PROCESS.</h2><p>There is no single detail that defines a well-executed interior. The outcome develops through a connected series of choices, interfaces and on-site actions.</p></div></div><div className="quality-grid">{qualityItems.map((item, index) => <article className="quality-item" key={item.title}><span>0{index + 1}</span><h3>{item.title}</h3><p>{item.copy}</p></article>)}</div></section><FinalCta /></>; }
