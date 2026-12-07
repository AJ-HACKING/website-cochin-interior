import { createFileRoute } from "@tanstack/react-router";
import { FinalCta, PageHero, ProjectPlaceholder } from "@/components/page-elements";

export const Route = createFileRoute("/projects")({
  head: () => ({ meta: [{ title: "Selected Interior Projects | COCHIN INTERIOR" }, { name: "description", content: "The COCHIN INTERIOR project archive is being prepared with genuine completed-work photography and verified project details." }, { property: "og:title", content: "Selected Work | COCHIN INTERIOR" }, { property: "og:description", content: "A project archive reserved exclusively for genuine COCHIN INTERIOR work." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }], links: [{ rel: "canonical", href: "https://cochininterior.in/projects" }] }),
  component: ProjectsPage,
});

function ProjectsPage() { return <><PageHero eyebrow="Projects / Genuine work only" title="WORK, WHEN IT'S READY TO BE SHOWN." copy="This archive is reserved for genuine COCHIN INTERIOR projects. Selected photography and verified details are currently being prepared." /><section className="selected-work section"><ProjectPlaceholder /><div className="projects-note"><p className="eyebrow">A truthful archive</p><p>We do not use stock, generated or internet imagery to represent completed work. Until the real project photography is ready, this page remains intentionally clear and considered.</p></div></section><FinalCta /></>; }
