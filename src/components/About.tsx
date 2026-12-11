import { ArrowUpRight, Compass, Target, Workflow } from "lucide-react";
import Reveal from "./Reveal";
import { company } from "@/data/site";

const values = [
  { icon: Compass, title: "Clarity first", text: "We start by understanding the real problem, then choose the right way to solve it." },
  { icon: Target, title: "Built with purpose", text: "Every feature should make work simpler, experiences better or outcomes stronger." },
  { icon: Workflow, title: "A lasting partner", text: "We value thoughtful collaboration and technology that can grow with your business." }
];

export default function About() {
  return (
    <section className="section about-section" id="about">
      <div className="container">
        <div className="section-topline"><span className="eyebrow">WHO WE ARE</span><span className="section-index">A PARTNER IN PROGRESS</span></div>
        <div className="about-grid">
          <Reveal><div className="section-heading"><span className="section-kicker">A little about us</span><h2>Good technology<br />should feel <em>effortless.</em></h2></div></Reveal>
          <Reveal delay={.12}><div className="about-intro"><p className="lead">KPL Infotech is a technology partner for businesses that want to make meaningful progress with software. We bring practical thinking, thoughtful design and dependable engineering together to turn everyday challenges into better digital experiences.</p><p>We believe good technology starts with listening. We take time to understand how your people work, what slows them down and what success should look like. Then we shape a solution that fits your goals, your users and your pace — without adding complexity for the sake of it.</p><p>From websites and custom applications to business platforms, automation and ongoing product support, we stay involved through the details: planning, design, development, testing and improvement. Our aim is simple: build things people enjoy using and businesses can rely on.</p><a href="#contact" className="text-link">More about KPL Infotech <ArrowUpRight size={17} /></a></div></Reveal>
        </div>
        <div className="values-grid">
          {values.map((item, i) => {
            const Icon = item.icon;
            return <Reveal key={item.title} delay={i * .08}><article className="value-card"><span className="value-icon"><Icon size={21} /></span><h3>{item.title}</h3><p>{item.text}</p></article></Reveal>;
          })}
        </div>
        <div className="about-footnote"><span className="about-year">{company.founded}</span><span>Building with curiosity, care and a commitment to better outcomes.</span><span className="about-location">DELHI, INDIA · BUSINESS & STUDENT SOLUTIONS</span></div>
      </div>
    </section>
  );
}
