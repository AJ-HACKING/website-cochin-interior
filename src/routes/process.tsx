import { createFileRoute } from "@tanstack/react-router";
import { FinalCta, PageHero } from "@/components/page-elements";
import { processSteps } from "@/content/site";

export const Route = createFileRoute("/process")({
  head: () => ({ meta: [{ title: "Our Interior Execution Process | COCHIN INTERIOR" }, { name: "description", content: "Discover the six-stage COCHIN INTERIOR process: Discover, Assess, Plan, Propose, Execute and Handover." }, { property: "og:title", content: "From First Conversation to Handover | COCHIN INTERIOR" }, { property: "og:description", content: "A clear six-stage approach to coordinated interior execution." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }], links: [{ rel: "canonical", href: "https://cochininterior.in/process" }] }),
  component: ProcessPage,
});

function ProcessPage() { return <><PageHero eyebrow="Process / Six stages" title="FROM FIRST CONVERSATION TO HANDOVER." copy="A more coordinated way to move from understanding the space to carrying out the agreed scope." /><section className="section"><ol className="process-detail">{processSteps.map((step) => <li key={step.number}><span>{step.number}</span><h2>{step.title}</h2><p>{step.copy}</p></li>)}</ol></section><section className="about-preview section"><p className="eyebrow">Coordination</p><h2>CLARITY AT EACH STAGE.</h2><p>The process is structured to support clear conversations and coordinated action without making assumptions about a project before its requirements are understood.</p></section><FinalCta /></>; }
