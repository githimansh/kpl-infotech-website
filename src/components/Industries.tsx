import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";
import { industries } from "@/data/site";

export default function Industries() {
  return (
    <section className="section industries-section" id="industries">
      <div className="container">
        <div className="section-topline"><span className="eyebrow">INDUSTRIES</span><span className="section-index">LOCAL UNDERSTANDING · GLOBAL MINDSET</span></div>
        <div className="section-heading heading-row"><div><span className="section-kicker">Different worlds, shared ambition</span><h2>We understand the<br/><em>work behind work.</em></h2></div><p className="heading-aside">Technology delivers value when it fits the reality of the people using it. We work across sectors with curiosity and care.</p></div>
        <div className="industry-grid">
          {industries.map((item, i) => <Reveal key={item.name} delay={i * .05}><article className="industry-card"><span className="industry-mark">{item.mark}</span><div><h3>{item.name}</h3><p>{item.detail}</p></div><ArrowUpRight size={18} className="industry-arrow"/></article></Reveal>)}
        </div>
      </div>
    </section>
  );
}
