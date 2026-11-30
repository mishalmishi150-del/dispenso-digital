"use client";
import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { SITE } from "@/lib/data";
const links = [["/", "Home"], ["/about", "About Us"], ["/services", "Services"], ["/contact", "Contact Us"]];
export default function Header() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const on = (h) => (h === "/" ? path === "/" : path.startsWith(h));
  return (
    <header className="top">
      <Link className="brand" href="/" aria-label="Dispenso Digital Agency home" onClick={() => setOpen(false)}>
        <span className="bmark"><img src="/logo.png" alt="" /></span>
        <span className="btxt"><b>DISPENSO</b><small>DIGITAL AGENCY</small></span>
      </Link>
      <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}><span /><span /></button>
      <nav id="nav" className={open ? "open" : ""}>
        <div className="links">{links.map(([h, n]) => <Link key={h} href={h} className={on(h) ? "on" : ""} onClick={() => setOpen(false)}>{n}</Link>)}</div>
        <a className="btn sm" href={SITE.wa} target="_blank" rel="noopener noreferrer">Get a Quote ↗</a>
      </nav>
    </header>
  );
}