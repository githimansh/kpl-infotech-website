import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";
import { projects } from "@/data/site";

export default function Projects() {
  return (
    <section className="section work-section" id="work">
      <div className="container">
        <div className="section-topline"><span className="eyebrow">SELECTED WORK</span><span className="section-index">THOUGHTFUL BY DESIGN</span></div>
        <div className="section-heading heading-row"><div><span className="section-kicker">A glimpse of what we do</span><h2>Ideas made<br /><em>tangible.</em></h2></div><p className="heading-aside">A selection of solution directions and product experiences. Detailed case studies can be added as approved project work is ready to share.</p></div>
        <div className="projects-grid">
          {projects.map((project, i) => <Reveal key={project.title} delay={i * .1}><article className={`project-card project-${project.tone}`}><div className="project-art"><div className="project-art-orbit" /><div className="project-window"><div className="window-dots"><i/><i/><i/></div><div className="window-content"><span className="window-initials">{project.initials}</span><div className="window-lines"><i/><i/><i/></div><div className="window-bars"><i/><i/><i/><i/></div></div></div><span className="project-art-label">KPL INFOTECH / CONCEPT</span></div><div className="project-info"><span className="project-category">{project.category}</span><h3>{project.title}</h3><p>{project.description}</p><div className="project-bottom"><span>{project.outcome}</span><a href="#contact" aria-label="Ask about our work"><ArrowUpRight size={18}/></a></div></div></article></Reveal>)}
        </div>
        <p className="portfolio-note">Project visuals shown are illustrative concepts, not client case studies.</p>
      </div>
    </section>
  );
}
