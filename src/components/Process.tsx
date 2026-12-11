import { ArrowRight } from "lucide-react";
import Reveal from "./Reveal";

const steps = [
  ["01", "Listen & understand", "We learn about your business, goals, users and the challenge worth solving."],
  ["02", "Shape the approach", "We define scope, priorities and a practical plan before moving into delivery."],
  ["03", "Design & build", "We create, test and refine the solution with regular feedback and clear communication."],
  ["04", "Launch & improve", "We support the release and help your solution keep getting better over time."]
];

export default function Process() {
  return (
    <section className="section process-section" id="process">
      <div className="container">
        <div className="section-topline"><span className="eyebrow">HOW WE WORK</span><span className="section-index">A CLEAR PATH FORWARD</span></div>
        <div className="section-heading"><span className="section-kicker">Our process</span><h2>Progress, made<br /><em>step by step.</em></h2></div>
        <div className="process-grid">{steps.map((step, i) => <Reveal key={step[0]} delay={i * .08}><article className="process-step"><div className="process-number">{step[0]}<span>{i < 3 && <ArrowRight size={17}/>}</span></div><h3>{step[1]}</h3><p>{step[2]}</p></article></Reveal>)}</div>
      </div>
    </section>
  );
}
