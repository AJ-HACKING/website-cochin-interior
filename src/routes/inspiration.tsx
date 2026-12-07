import { createFileRoute } from "@tanstack/react-router";
import { FinalCta, PageHero } from "@/components/page-elements";
import { InspirationGallery } from "@/components/inspiration-gallery";

export const Route = createFileRoute("/inspiration")({
  head: () => ({ meta: [{ title: "Interior Inspiration Library | COCHIN INTERIOR" }, { name: "description", content: "A curated visual reference library for contemporary residential, commercial, kitchen, bedroom and renovation possibilities." }, { property: "og:title", content: "A Library of Possibilities | COCHIN INTERIOR" }, { property: "og:description", content: "Clearly labelled interior inspiration and design reference imagery." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }], links: [{ rel: "canonical", href: "https://cochininterior.in/inspiration" }] }),
  component: InspirationPage,
});

function InspirationPage() { return <><PageHero eyebrow="Inspiration / What could be created" title="A LIBRARY OF POSSIBILITIES." copy="Materials, rooms and details gathered to support early conversations about how a space might feel and function." /><section className="section"><p className="gallery-disclaimer"><strong>Inspiration, not project claims.</strong> These images are visual references only and are not presented as completed COCHIN INTERIOR work.</p><InspirationGallery /></section><FinalCta /></>; }
