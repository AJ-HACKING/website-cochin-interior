import { Link } from "@tanstack/react-router";
import { MessageCircle, Phone, Send } from "lucide-react";
import { company } from "@/content/site";

export function MobileActions() {
  return <nav className="mobile-actions" aria-label="Quick contact"><a href={company.phones[0].href}><Phone />Call</a><a href={company.whatsapp}><MessageCircle />WhatsApp</a><Link to="/contact"><Send />Enquire</Link></nav>;
}
