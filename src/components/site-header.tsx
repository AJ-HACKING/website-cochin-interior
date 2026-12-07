import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/logo";

const navItems = [
  { to: "/services", label: "Services" },
  { to: "/projects", label: "Projects" },
  { to: "/inspiration", label: "Inspiration" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="site-header">
      <Logo />
      <nav className="desktop-nav" aria-label="Main navigation">
        {navItems.map((item) => <Link key={item.to} to={item.to} activeProps={{ "aria-current": "page" }}>{item.label}</Link>)}
      </nav>
      <Button asChild variant="header" size="brand" className="header-cta"><Link to="/contact">Start a project <span aria-hidden="true">↗</span></Link></Button>
      <Button variant="nav" size="iconLg" className="menu-button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen((value) => !value)}>
        {open ? <X /> : <Menu />}
      </Button>
      {open ? (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {navItems.map((item, index) => <Link key={item.to} to={item.to}><span>0{index + 1}</span>{item.label}</Link>)}
          <Button asChild variant="gold" size="brand"><Link to="/contact">Start a project <span aria-hidden="true">↗</span></Link></Button>
        </nav>
      ) : null}
    </header>
  );
}
