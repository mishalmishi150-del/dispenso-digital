import Link from "next/link";
import { notFound } from "next/navigation";
import { services, waFor } from "@/lib/data";
import { Process } from "@/components/Blocks";
export const dynamicParams = false;
export const generateStaticParams = () => services.map((s) => ({ slug: s.slug }));
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  return s ? { title: s.title, description: s.short, alternates: { canonical: "/services/" + s.slug } } : {};
}
export default async function Service({ params }) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) notFound();
  return (<>
    <section className="phead"><div className="wrap"><p><Link className="link" href="/services">All services</Link></p><h1>{s.title}</h1><p className="lead">{s.short}</p></div></section>
    <section className="sec"><div className="wrap two"><div className="sdimg" style={{ backgroundImage: `url(/images/${s.slug}.jpg), linear-gradient(135deg,#1160a0,#03377d)` }} role="img" aria-label={s.title} />
      <div><p>{s.body}</p><h3>What we help with</h3><ul className="pts">{s.points.map((p) => <li key={p}>{p}</li>)}</ul>
        <a className="btn" href={waFor(s.title)} target="_blank" rel="noopener noreferrer">Ask about this service</a></div></div></section>
    <section className="sec alt"><div className="wrap"><h2>How it works</h2><Process /></div></section>
  </>);
}
