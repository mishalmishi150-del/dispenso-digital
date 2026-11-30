import Link from "next/link";
import { SITE, services } from "@/lib/data";
export default function Footer() {
  return (
    <>
      <footer className="ft">
        <div className="wrap fgrid">
          <div>
            <img className="flogo" src="/logo.png" alt="Dispenso Digital Agency" />
            <p className="fdesc">Practical business and digital solutions, with clear communication at every step.</p>
            <a className="fbtn" href={"tel:" + SITE.tel}>{SITE.phone}</a>
          </div>
          <div><h4>Pages</h4><Link href="/">Home</Link><Link href="/about">About Us</Link><Link href="/services">Services</Link><Link href="/contact">Contact Us</Link></div>
          <div><h4>Services</h4>{services.map((s) => <Link key={s.slug} href={"/services/" + s.slug}>{s.title}</Link>)}</div>
          <div><h4>Get in touch</h4><p className="fdesc">Questions about your project? Send us a message and we will reply.</p>
            <a href={"mailto:" + SITE.email}>{SITE.email}</a>
            <a className="flink" href={SITE.wa} target="_blank" rel="noopener noreferrer">Chat on WhatsApp ↗</a></div>
        </div>
        <p className="copy">© {new Date().getFullYear()} Dispenso Digital Agency. All rights reserved.</p>
      </footer>
      <a className="wa" href={SITE.wa} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
        <svg viewBox="0 0 32 32" width="28" height="28" fill="#fff"><path d="M16 3a13 13 0 0 0-11 19.8L3 29l6.4-2A13 13 0 1 0 16 3zm0 2.4a10.6 10.6 0 1 1-5.6 19.6l-.4-.3-3.7 1.1 1.2-3.6-.3-.4A10.6 10.6 0 0 1 16 5.4zm-4 5.3c-.3 0-.7.1-1 .5-.4.4-1.3 1.3-1.3 3.1s1.3 3.6 1.5 3.8c.2.3 2.6 4.1 6.4 5.6 3.1 1.2 3.8 1 4.5.9.7-.1 2.2-.9 2.5-1.8.3-.9.3-1.6.2-1.8l-.7-.4-2.4-1.2c-.3-.1-.6-.2-.8.2l-1.1 1.3c-.2.2-.4.3-.7.1-.4-.2-1.5-.6-2.8-1.7-1-.9-1.7-2-1.9-2.4-.2-.3 0-.5.2-.7l.5-.6.3-.5v-.5l-1.1-2.6c-.3-.7-.5-.6-.8-.6z" /></svg>
      </a>
    </>
  );
}
