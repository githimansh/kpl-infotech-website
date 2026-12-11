import {
  ArrowUpRight, Code2, Globe2, Layers3, Sparkles, Smartphone, Cloud,
  Palette, ShieldCheck, Workflow
} from "lucide-react";
import Reveal from "./Reveal";
import { services } from "@/data/site";

const icons = [Code2, Globe2, Layers3, Sparkles, Smartphone, Cloud, Palette, ShieldCheck, Workflow];

export default function Services() {
  return (
    <section className="section services-section" id="services">
      <div className="container">
        <div className="section-topline"><span className="eyebrow">OUR CAPABILITIES</span><span className="section-index">THINK · DESIGN · BUILD · SUPPORT</span></div>
        <div className="section-heading heading-row">
          <div><span className="section-kicker">What we bring to the table</span><h2>Technology should<br/>move you <em>forward.</em><span className="heading-support">From a clearer first idea to a product your team can depend on.</span></h2></div>
          <p className="heading-aside">We bring strategy, design and engineering into one thoughtful process. Whether you are starting from scratch, improving an existing product or connecting disconnected systems, we focus on work that makes a visible difference.</p>
        </div>
        <div className="services-grid">
          {services.map((service, i) => {
            const Icon = icons[i % icons.length];
            return (
              <Reveal key={service.number} delay={(i % 3) * .06}>
                <article className={`service-card service-card-${i % 4}`}>
                  <div className="service-card-top"><span className="service-number">{service.number}</span><span className="service-icon"><Icon size={21} strokeWidth={1.7}/></span></div>
                  <h3>{service.title}</h3><p>{service.description}</p>
                  <div className="service-tags">{service.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
                  <a href="#contact" className="card-arrow" aria-label={`Discuss ${service.title}`}><ArrowUpRight size={18}/></a>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
