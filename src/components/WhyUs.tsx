import { ArrowUpRight, ShieldCheck, MessagesSquare, Blocks, HeartHandshake } from "lucide-react";
import Reveal from "./Reveal";

const reasons = [
  { icon: ShieldCheck, title: "Quality with intent", text: "We care about the details that make software dependable, secure and easy to use." },
  { icon: MessagesSquare, title: "Clear communication", text: "You stay informed, involved and clear on what is happening at every stage." },
  { icon: Blocks, title: "Designed to evolve", text: "We build with maintainability and future growth in mind, not just the first release." },
  { icon: HeartHandshake, title: "People-first partnership", text: "A collaborative approach that respects your goals, time and investment." }
];

export default function WhyUs() {
  return (
    <section className="why-section">
      <div className="container why-grid">
        <Reveal><div className="why-copy"><span className="section-kicker section-kicker-light">The KPL Infotech difference</span><h2>Not just a vendor.<br /><em>A team in your corner.</em></h2><p>Good partnerships are built on trust, ownership and a shared commitment to getting the details right.</p><a href="#contact" className="button button-light">Let&apos;s work together <ArrowUpRight size={17}/></a></div></Reveal>
        <div className="why-list">{reasons.map((item, i) => { const Icon = item.icon; return <Reveal key={item.title} delay={i * .08}><article className="why-item"><span><Icon size={21}/></span><div><h3>{item.title}</h3><p>{item.text}</p></div><b>0{i + 1}</b></article></Reveal>; })}</div>
      </div>
    </section>
  );
}
