import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { BeforeAfterSection, FinalCta, InspirationStrip, ProjectPlaceholder, ServiceList } from "@/components/page-elements";
import { SectionHeading } from "@/components/section-heading";
import { VideoSection } from "@/components/video-section";
import { capabilities, inspirationItems, processSteps } from "@/content/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "COCHIN INTERIOR | Interior Contracting & Renovation Kochi" },
      { name: "description", content: "Interior contracting, turnkey execution and renovation for residential and commercial spaces in Kochi and Kerala." },
      { property: "og:title", content: "COCHIN INTERIOR | Interiors. Execution. Built Around You." },
      { property: "og:description", content: "Interior contracting, turnkey execution and renovation for residential and commercial spaces." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://cochininterior.in/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://cochininterior.in/" }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify({ "@context": "https://schema.org", "@type": "ProfessionalService", name: "COCHIN INTERIOR", url: "https://cochininterior.in", email: "contact@cochininterior.in", telephone: "+919895182659", address: { "@type": "PostalAddress", streetAddress: "5th Floor, Kandamkulathy Towers, M.G. Road, KPCC Junction", addressLocality: "Ernakulam", addressRegion: "Kerala", postalCode: "682011", addressCountry: "IN" }, areaServed: "Kerala" }) }],
  }),
  component: Index,
});

function Index() {
  const capabilityImages = [
    inspirationItems[0],
    inspirationItems[13],
    inspirationItems[14],
    inspirationItems[16],
  ];
  return (
    <>
      <section className="hero"><div className="hero-art" aria-hidden="true" /><div className="hero-content"><p className="eyebrow">COCHIN INTERIOR / KOCHI, KERALA</p><h1>INTERIORS.<br />EXECUTION.<br /><em>BUILT AROUND YOU.</em></h1><p className="hero-copy">Interior contracting, turnkey execution and renovation for residential and commercial spaces.</p><div className="button-row"><Button asChild variant="gold" size="brand"><Link to="/contact">Start a project <span aria-hidden="true">↗</span></Link></Button><Button asChild variant="light" size="brand"><Link to="/projects">Explore our work <span aria-hidden="true">↓</span></Link></Button></div></div><p className="hero-note">A considered approach to spaces</p></section>
      <section className="statement section"><SectionHeading eyebrow="Our point of view" title="MORE THAN INTERIORS." /><p className="statement-copy">Designed with purpose. Executed with precision. COCHIN INTERIOR brings interior contracting, turnkey execution, renovation and related works together through one coordinated approach.</p></section>
      <section className="capabilities"><div className="capability-intro"><p className="eyebrow">Core capabilities</p><p>From individual interior works to complete execution, our services are organised around the needs of your space.</p></div><div className="capability-grid">{capabilities.map((item, index) => { const visual = capabilityImages[index]; if (!visual) return null; return <article className="capability" key={item.number}><div className="capability-image"><img src={visual.image} alt={`${item.title} inspiration reference`} width="1536" height="1024" loading={index === 0 ? "eager" : "lazy"} /><span>{item.number}</span></div><div className="capability-body"><h3>{item.title}</h3><p>{item.description}</p><Link className="editorial-link" to="/services">Explore <span aria-hidden="true">↗</span></Link></div></article>; })}</div></section>
      <section className="section"><SectionHeading eyebrow="Services" title="A COMPLETE SCOPE, CLEARLY ORGANISED." copy="From individual elements to coordinated execution, explore the work we can discuss for your space." /><ServiceList /><Button asChild variant="outline" size="brand"><Link to="/services">View all services <span aria-hidden="true">↗</span></Link></Button></section>
      <BeforeAfterSection />
      <section className="selected-work section"><SectionHeading light eyebrow="Our work · What we have actually executed" title="WORK, WHEN IT'S READY TO BE SHOWN." copy="Our project archive will feature genuine COCHIN INTERIOR work—never stock imagery presented as completed projects." /><ProjectPlaceholder compact /></section>
      <section className="section"><SectionHeading eyebrow="How we work" title="FROM FIRST CONVERSATION TO HANDOVER." /><ol className="process-grid">{processSteps.map((step) => <li key={step.number}><span>{step.number}</span><strong>{step.title}</strong></li>)}</ol><Button asChild variant="outline" size="brand"><Link to="/process">Our process <span aria-hidden="true">↗</span></Link></Button></section>
      <section className="quality-band section"><div><p className="eyebrow">Materials & quality</p><h2>WHAT GOES INTO A SPACE MATTERS.</h2></div><p>Materials, workmanship, finishing, coordination and scope clarity all shape the outcome—and the way a space performs over time.</p><Button asChild variant="outline" size="brand"><Link to="/materials-quality">Materials & quality <span aria-hidden="true">↗</span></Link></Button></section>
      <VideoSection />
      <section className="about-preview section"><p className="eyebrow">About COCHIN INTERIOR</p><h2>BUILT ON A MORE COORDINATED WAY OF WORKING.</h2><p>Practical planning and considered execution for residential, commercial, renovation and turnkey interior work.</p><Button asChild variant="light" size="brand"><Link to="/about">About us <span aria-hidden="true">↗</span></Link></Button></section>
      <section className="section"><SectionHeading eyebrow="Inspiration · What is possible" title="A LIBRARY OF POSSIBILITIES." copy="A curated gallery of visual references, clearly identified as inspiration rather than completed COCHIN INTERIOR projects." /><InspirationStrip /><Button asChild variant="outline" size="brand"><Link to="/inspiration">Explore inspiration <span aria-hidden="true">↗</span></Link></Button></section>
      <FinalCta />
    </>
  );
}
