import ContactForm from "@/components/ContactForm";
import { SITE } from "@/lib/data";
export const metadata = { title: "Contact Us", description: "Contact Dispenso Digital Agency by email, phone or WhatsApp.", alternates: { canonical: "/contact" } };
export default function Contact() {
  return (<>
    <section className="phead"><div className="wrap"><h1>Contact us</h1><p className="lead">Tell us about your project, or reach us directly.</p></div></section>
    <section className="sec"><div className="wrap cg"><ContactForm />
      <div className="info"><h3>Email</h3><a href={"mailto:" + SITE.email}>{SITE.email}</a><h3>Phone</h3><a href={"tel:" + SITE.tel}>{SITE.phone}</a><h3>WhatsApp</h3><a className="btn wab" href={SITE.wa} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a></div></div></section>
  </>);
}
