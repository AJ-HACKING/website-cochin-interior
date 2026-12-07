import { Link } from "@tanstack/react-router";
import { company, serviceGroups } from "@/content/site";
import { Logo } from "@/components/logo";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-top"><Logo /><p>Interior contracting, turnkey execution and renovation for residential and commercial spaces.</p></div>
      <div className="footer-grid">
        <div><p className="footer-label">Visit</p><address>{company.address.map((line) => <span key={line}>{line}<br /></span>)}</address></div>
        <div><p className="footer-label">Contact</p>{company.phones.map((phone) => <a key={phone.href} href={phone.href}>{phone.display}</a>)}<a href={`mailto:${company.email}`}>{company.email}</a></div>
        <div><p className="footer-label">Navigate</p><Link to="/services">Services</Link><Link to="/projects">Projects</Link><Link to="/inspiration">Inspiration</Link><Link to="/about">About</Link><Link to="/contact">Contact</Link></div>
        <div><p className="footer-label">Services</p>{serviceGroups.map((group) => <Link to="/services" key={group.title}>{group.title}</Link>)}</div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} COCHIN INTERIOR</span><span>{company.website}</span></div>
    </footer>
  );
}
