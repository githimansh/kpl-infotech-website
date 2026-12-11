import { ArrowUpRight, Users, Rocket, Handshake } from "lucide-react";
import Reveal from "./Reveal";

const models = [
  { icon: Rocket, n: "01", title: "Project delivery", text: "A clearly scoped engagement with agreed milestones, deliverables and a focused team.", best: "A defined product or business need" },
  { icon: Users, n: "02", title: "Dedicated team", text: "A consistent engineering team that works alongside your people and priorities.", best: "An ongoing roadmap or growing backlog" },
  { icon: Handshake, n: "03", title: "Ongoing partnership", text: "Long-term product support, improvements and technical guidance as your needs evolve.", best: "Products that need continuous care" }
];

export default function Engagement() {
  return (
    <section className="engagement-section" id="work">
      <div className="container"><div className="trust-strip"><div><strong>10+</strong><span>Trusted clients</span></div><div><strong>100+</strong><span>School & college ERP users handled</span></div><div><strong>10</strong><span>College tie-up opportunities</span></div><div><strong>360°</strong><span>ERP · Development · Training</span></div></div><div className="engagement-inner">
        <Reveal><div className="engagement-heading"><span className="section-kicker section-kicker-light">TRUSTED DELIVERY · PRACTICAL PARTNERSHIPS</span><h2>Technology that works<br/><em>from idea to impact.</em></h2><p>From school and college ERP systems to custom software and industrial training, KPL Infotech brings technology, implementation and learning together.</p><a href="#contact" className="button button-light">Find your fit <ArrowUpRight size={16}/></a></div></Reveal>
        <div className="engagement-cards">{models.map((item, i) => {const Icon=item.icon; return <Reveal key={item.title} delay={i*.08}><article className="engagement-card"><div className="engagement-card-top"><span>{item.n}</span><Icon size={21}/></div><h3>{item.title}</h3><p>{item.text}</p><div><small>BEST FOR</small><strong>{item.best}</strong></div></article></Reveal>;})}</div>
      </div></div>
    </section>
  );
}
