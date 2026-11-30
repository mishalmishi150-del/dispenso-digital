import { ServiceGrid } from "@/components/Blocks";
export const metadata = { title: "Services", description: "E-commerce, import, export, logistics, sourcing support and web development from Dispenso Digital Agency.", alternates: { canonical: "/services" } };
export default function Services() {
  return (<>
    <section className="phead"><div className="wrap"><h1>Our services</h1><p className="lead">Business solutions designed around your goals.</p></div></section>
    <section className="sec"><div className="wrap"><ServiceGrid /></div></section>
  </>);
}
