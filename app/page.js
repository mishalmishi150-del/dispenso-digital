import Link from "next/link";
import Reveal from "@/components/Reveal";
import { ServiceGrid, Why, Process } from "@/components/Blocks";
import { SITE } from "@/lib/data";
export const metadata = { title: { absolute: "Dispenso Digital Agency | Business & Digital Solutions" }, alternates: { canonical: "/" } };
export default function Home() {
  return (<>
    <section className="hero"><div className="wrap hg">
      <div><h1>Your business, ready for its next stage.</h1>
        <p className="lead">From e-commerce and sourcing to shipping and web development, Dispenso Digital Agency brings practical solutions together under one team.</p>
        <div className="hbtns"><Link className="btn" href="/services">Explore our services</Link><a className="btn ghost" href={SITE.wa} target="_blank" rel="noopener noreferrer">Let’s talk</a></div></div>
      <div className="bars" aria-hidden="true"><i /><i /><i /><i /><i /></div>
    </div></section>
    <section className="sec"><div className="wrap aboutc"><div className="aimg" style={{ backgroundImage: "url(/images/buyer-sourcing.jpg), linear-gradient(135deg,#1160a0,#03377d)" }} role="img" aria-label="Business handshake" /><Reveal><p className="eyebrow">About us</p><h2>About Dispenso Digital</h2><p>Dispenso Digital Agency helps businesses handle the work around growth, from setting up online and sourcing products to moving goods and building a professional website. We keep things simple: listen first, plan clearly, and communicate at every step.</p><Link className="link" href="/about">More about us</Link></Reveal></div></section>
    <section className="sec alt" id="services"><div className="wrap"><p className="eyebrow">Services</p><h2>Six services to support how your business grows</h2><ServiceGrid /></div></section>
    <section className="sec"><div className="wrap"><p className="eyebrow">Why us</p><h2>Why businesses choose Dispenso</h2><Why /></div></section>
    <section className="sec alt"><div className="wrap"><p className="eyebrow">Our process</p><h2>How a project works with us</h2><Process /></div></section>
  </>);
}