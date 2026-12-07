import { createFileRoute } from "@tanstack/react-router";
import { ContactForm } from "@/components/contact-form";
import { PageHero } from "@/components/page-elements";
import { company } from "@/content/site";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [{ title: "Contact COCHIN INTERIOR | Start a Project in Kochi" }, { name: "description", content: "Contact COCHIN INTERIOR in Ernakulam for residential, commercial, renovation, interior contracting, turnkey and maintenance enquiries." }, { property: "og:title", content: "Start a Project | COCHIN INTERIOR" }, { property: "og:description", content: "Tell us about your interior, renovation or contracting requirement." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }], links: [{ rel: "canonical", href: "https://cochininterior.in/contact" }] }),
  component: ContactPage,
});

function ContactPage() { return <><PageHero eyebrow="Contact / Start a conversation" title="TELL US ABOUT YOUR SPACE." copy="Share the essentials of your residential, commercial, renovation or interior contracting requirement." /><section className="section contact-layout"><div className="contact-details"><p className="eyebrow">COCHIN INTERIOR</p><h2>LET&apos;S TALK.</h2><div className="contact-block"><span>Visit</span><address>{company.address.map((line) => <div key={line}>{line}</div>)}</address></div><div className="contact-block"><span>Call</span>{company.phones.map((phone) => <a key={phone.href} href={phone.href}>{phone.display}</a>)}</div><div className="contact-block"><span>Email</span><a href={`mailto:${company.email}`}>{company.email}</a></div><div className="contact-block"><span>Website</span><a href="https://cochininterior.in">{company.website}</a></div></div><ContactForm /></section></>; }