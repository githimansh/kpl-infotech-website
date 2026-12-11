import Reveal from "./Reveal";
import { technologies } from "@/data/site";

export default function TechStack() {
  return (
    <section className="tech-section">
      <div className="container tech-inner">
        <Reveal><div><span className="section-kicker section-kicker-light">The tools behind the work</span><h2>Modern tools.<br /><em>Thoughtful execution.</em></h2><p>We select technologies based on what your product needs — balancing performance, reliability and long-term maintainability.</p></div></Reveal>
        <Reveal delay={.12}><div className="tech-cloud">{technologies.map((tech, i) => <span key={tech} className={`tech-pill tech-pill-${i % 4}`}>{tech}</span>)}</div></Reveal>
      </div>
    </section>
  );
}
