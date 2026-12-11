import { ArrowUpRight, BookOpen, Compass, Lightbulb } from "lucide-react";
import Reveal from "./Reveal";

const items = [
  { type: "BUYER'S GUIDE", icon: Compass, title: "From business problem to software brief", text: "The questions to answer before investing in a custom software project.", time: "A practical starting point" },
  { type: "DIGITAL OPERATIONS", icon: BookOpen, title: "When is it time to move beyond spreadsheets?", text: "Signals that your growing team may need a connected business system.", time: "For growing businesses" },
  { type: "AI & AUTOMATION", icon: Lightbulb, title: "Finding the right first AI use case", text: "Start with repeatable tasks, clear outcomes and people who will use it.", time: "A grounded approach" }
];

export default function Insights() {
  return (
    <section className="section insights-section" id="insights">
      <div className="container">
        <div className="section-topline"><span className="eyebrow">IDEAS & PERSPECTIVES</span><span className="section-index">THINK AHEAD</span></div>
        <div className="section-heading heading-row"><div><span className="section-kicker">A little food for thought</span><h2>Better questions<br/>make <em>better products.</em></h2></div><p className="heading-aside">Useful starting points for teams thinking about software, digital operations and practical automation.</p></div>
        <div className="insights-grid">{items.map((item,i)=>{const Icon=item.icon;return <Reveal key={item.title} delay={i*.07}><article className="insight-card"><div className="insight-icon"><Icon size={21}/></div><span className="insight-type">{item.type}</span><h3>{item.title}</h3><p>{item.text}</p><div className="insight-bottom"><span>{item.time}</span><ArrowUpRight size={17}/></div></article></Reveal>;})}</div>
        <p className="insights-note">Editorial topics preview — full articles can be added as the KPL Infotech insights library grows.</p>
      </div>
    </section>
  );
}
