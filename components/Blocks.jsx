import Link from "next/link";
import Reveal from "./Reveal";
import ProcessTabs from "./ProcessTabs";
import { services, benefits, SITE } from "@/lib/data";
export function ServiceGrid() {
  return (
    <div className="grid">
      {services.map((s, i) => (
        <Reveal key={s.slug} className="scard">
          <div className="simg" style={{ backgroundImage: `url(/images/${s.slug}.jpg), linear-gradient(135deg,#1160a0,#03377d)` }}><span className="num">{String(i + 1).padStart(2, "0")}</span></div>
          <div className="sbody"><h3>{s.title}</h3><p>{s.short}</p><Link className="link" href={"/services/" + s.slug}>View details →</Link></div>
        </Reveal>
      ))}
    </div>
  );
}
export function Why() {
  return <ul className="why">{benefits.map(([t, d], i) => <Reveal as="li" key={t}><span className="k">{String(i + 1).padStart(2, "0")}</span><h3>{t}</h3><p>{d}</p></Reveal>)}</ul>;
}
export function Process() {
  return <ProcessTabs />;
}
export function CTA() {
  return (
    <section className="ctas"><div className="wrap"><div className="ctab">
      <div><p className="ceyebrow">Let’s work together</p><h2>Ready to start<br /><span>your project?</span></h2><p className="csub">Tell us what you need and we will help you find the right solution.</p></div>
      <div className="ctabtns"><Link className="btn" href="/contact">Start your project →</Link><a className="btn ghost" href={SITE.wa} target="_blank" rel="noopener noreferrer">WhatsApp</a></div>
    </div></div></section>
  );
}