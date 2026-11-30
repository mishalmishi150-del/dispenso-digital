import { Why, Process } from "@/components/Blocks";
export const metadata = { title: "About Us", description: "Learn how Dispenso Digital Agency works with businesses.", alternates: { canonical: "/about" } };
export default function About() {
  return (<>
    <section className="phead"><div className="wrap"><h1>About Dispenso Digital Agency</h1><p className="lead">One team for the practical work that helps a business grow.</p></div></section>
    <section className="sec"><div className="wrap two"><h2>Who we are</h2><div><p>Dispenso Digital Agency supports businesses across e-commerce, international trade, logistics, sourcing and web development. Instead of coordinating many separate providers, you work with one team that understands the full picture.</p><p>We focus on clear communication, realistic planning and steady progress, so you always know where your project stands.</p></div></div></section>
    <section className="sec alt"><div className="wrap"><h2>Why choose us</h2><Why /></div></section>
    <section className="sec"><div className="wrap"><h2>How we work</h2><Process /></div></section>
  </>);
}
