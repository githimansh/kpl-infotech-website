import { ArrowUpRight, GraduationCap, HeartPulse, ShoppingBag, Building2, Users, BriefcaseBusiness, Workflow } from "lucide-react";
import Reveal from "./Reveal";

const solutions = [
  { icon: GraduationCap, label: "EDUCATION", title: "A better-connected institute.", text: "Bring enquiries, admissions, student records, fees, attendance, examinations and parent communication into one organised experience. Give administrators a clearer view of daily activity while making routine tasks easier for teachers, students and families.", tags: ["School ERP", "Coaching ERP"], color: "lavender" },
  { icon: HeartPulse, label: "HEALTHCARE", title: "Clearer healthcare operations.", text: "Help clinical and administrative teams coordinate information, staff activity, appointments and day-to-day processes. Build around the way your facility operates, with a focus on clarity, accountability and dependable access to information.", tags: ["Hospital workflows", "Staff operations"], color: "mint" },
  { icon: ShoppingBag, label: "COMMERCE", title: "Commerce that works together.", text: "Create a smoother journey from product discovery to checkout, order fulfilment and after-sales support. Connect customers, sellers and internal teams with a commerce experience that can evolve as the business grows.", tags: ["E-commerce", "Multi-vendor"], color: "peach" },
  { icon: Building2, label: "BUSINESS", title: "Less busywork. More momentum.", text: "Bring enquiries, customers, tasks, teams, billing and reporting into a connected workspace. Replace scattered spreadsheets and repeated manual work with a system that reflects how your business actually runs.", tags: ["Business apps", "Automation"], color: "sky" },
  { icon: Users, label: "CUSTOMER EXPERIENCE", title: "Make every interaction easier.", text: "Give customers and partners a simple place to raise requests, follow progress, find information and stay connected with your team.", tags: ["Customer portals", "Self-service"], color: "lavender" },
  { icon: BriefcaseBusiness, label: "CRM & SALES", title: "Keep every opportunity in view.", text: "Organise leads, follow-ups, customer conversations and sales activity so teams can focus on relationships and timely action.", tags: ["CRM", "Sales workflows"], color: "mint" },
  { icon: Workflow, label: "OPERATIONS", title: "Connect the work behind the scenes.", text: "Bring approvals, task ownership, inventory updates and recurring processes into clear workflows with better visibility.", tags: ["Workflow tools", "Operations"], color: "peach" }
];

export default function Solutions() {
  return (
    <section className="section solutions-section" id="solutions">
      <div className="container">
        <div className="section-topline"><span className="eyebrow">SOLUTIONS THAT FIT</span><span className="section-index">BUILT AROUND YOUR WORLD</span></div>
        <div className="section-heading heading-row">
          <div><span className="section-kicker">Made for the way you work</span><h2>Not off-the-shelf.<br/><em>Made to make sense.</em></h2></div>
          <p className="heading-aside">Every organisation has its own moving parts. We take time to understand your process, map the friction and build around the people who will use the system every day. The result is technology that feels natural to adopt and practical to grow.</p>
        </div>
        <div className="solutions-grid">
          {solutions.map((item, i) => { const Icon = item.icon; return (
            <Reveal key={item.title} delay={i * .07}>
              <article className={`solution-card solution-${item.color}`}>
                <div className="solution-card-top"><span>{item.label}</span><Icon size={24}/></div>
                <h3>{item.title}</h3><p>{item.text}</p>
                <div className="solution-tags">{item.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
                <a href="#contact" aria-label={`Discuss ${item.label} solution`}><span>Explore this solution</span><ArrowUpRight size={17}/></a>
              </article>
            </Reveal>
          );})}
        </div>
      </div>
    </section>
  );
}
