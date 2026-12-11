import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2, Compass, Layers3, Lightbulb, ShieldCheck } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";

const content = {
  about: {
    eyebrow: "GET TO KNOW KPL INFOTECH",
    title: "Good work starts with understanding what matters.",
    intro: "We are a technology partner for teams that want to make progress with clarity. We listen first, ask useful questions and build around the real needs of your business.",
    story: "KPL Infotech brings business thinking and software engineering together. We work across websites, custom applications, business platforms and digital operations. Our approach is straightforward: understand the people and process behind the brief, agree on what success looks like, then deliver in clear and manageable steps.",
    cards: [
      ["Clarity before code", "We make time to understand the problem, the people involved and the outcome you actually need."],
      ["Care in the details", "Thoughtful design, maintainable engineering and meaningful testing are part of the work — not afterthoughts."],
      ["Partnership beyond launch", "We stay available to improve, support and evolve the product as your business changes."]
    ],
    points: ["Direct and transparent communication", "Practical recommendations, not unnecessary complexity", "A focus on usability, reliability and long-term value", "A collaborative process with visible progress"]
  },
  services: {
    eyebrow: "OUR SERVICES",
    title: "From the first sketch to the system your team relies on.",
    intro: "One connected team for strategy, design, engineering and ongoing improvement. Bring us a clear brief or an early idea — we can help shape the right next step.",
    story: "Good delivery is more than writing code. It means making sensible technical choices, keeping users in view, communicating clearly and checking the details before release. We bring those parts together so your digital investment has a strong foundation and a practical path forward.",
    cards: [
      ["Custom software & web apps", "Business applications, portals, dashboards and workflow tools shaped around your processes."],
      ["Websites & digital experiences", "Responsive, accessible websites that explain your value and make it easy for customers to take action."],
      ["ERP & business systems", "Connected tools for records, teams, billing, operations, reporting and day-to-day administration."],
      ["AI & process automation", "Useful assistants and automations for repeatable tasks, information access and operational efficiency."],
      ["Mobile application development", "Practical mobile experiences that keep customers and teams connected on the move."],
      ["Cloud, quality & support", "Deployment, testing, maintenance and technical support to keep products dependable after launch."]
    ],
    points: ["Discovery and requirements", "UX and interface design", "Frontend and backend development", "Testing, deployment and ongoing support"]
  },
  solutions: {
    eyebrow: "SOLUTIONS FOR REAL BUSINESS NEEDS",
    title: "Technology that fits the way your business works.",
    intro: "We do not force every organisation into the same product. We learn how your work happens and shape systems around your teams, customers and priorities.",
    story: "The right solution should make daily work easier to understand and easier to manage. That may mean replacing disconnected spreadsheets, giving customers a self-service portal, bringing information into one place or improving a process that has become difficult to scale.",
    cards: [
      ["School & coaching ERP", "Manage enquiries, admissions, student profiles, fees, attendance, examinations and parent communication."],
      ["Healthcare operations", "Support hospital and clinic administration with connected workflows, staff coordination and operational visibility."],
      ["E-commerce platforms", "Build online stores and multi-vendor experiences with catalogues, orders, payments and seller workflows."],
      ["Business management systems", "Bring customers, teams, tasks, billing and reporting into a workspace designed for your operations."],
      ["Customer & partner portals", "Give customers, vendors and partners a clear place to access information and complete common tasks."],
      ["Workflow automation", "Reduce repetitive hand-offs and manual data entry with practical, measurable process improvements."]
    ],
    points: ["Designed around actual workflows", "Clear roles and access for different users", "Useful reporting and operational visibility", "Room to adapt as requirements grow"]
  },
  industries: {
    eyebrow: "INDUSTRIES WE SUPPORT",
    title: "Different industries. A shared need for better tools.",
    intro: "Every sector has its own language, pressures and ways of working. We take the time to understand that context before recommending technology.",
    story: "We bring a curious, practical mindset to each engagement. Rather than assuming that one workflow suits everyone, we work with the people closest to the process and identify where software can remove friction, improve visibility or create a better experience.",
    cards: [
      ["Education", "Schools, colleges and coaching institutes looking to simplify academic and administrative operations."],
      ["Healthcare", "Hospitals, clinics and care teams that need dependable information and coordinated processes."],
      ["Retail & commerce", "Retailers and digital sellers building smoother customer journeys and more connected operations."],
      ["Professional services", "Consultancies and service businesses managing clients, projects, teams and billing."],
      ["Logistics & operations", "Teams coordinating inventory, dispatch, delivery status and work across locations."],
      ["Startups & growing businesses", "Ambitious teams that need the right digital foundations without unnecessary overhead."]
    ],
    points: ["We learn the terminology and realities of your sector", "We involve the people who will use the solution", "We prioritise adoption and day-to-day usefulness", "We plan for changing needs and future growth"]
  }
} as const;

type PageKey = keyof typeof content;
export default function DetailPage({ page }: { page: PageKey }) {
  const item = content[page];
  return <><Header/><main className="detail-page">
    <section className="detail-hero"><div className="detail-orb detail-orb-one"/><div className="detail-orb detail-orb-two"/><div className="container detail-hero-inner"><span className="detail-eyebrow">{item.eyebrow}</span><h1>{item.title}</h1><p>{item.intro}</p><div className="detail-actions"><Link className="button button-primary" href="/#contact">Talk about your project <ArrowUpRight size={17}/></Link><Link className="detail-back" href="/">Back to homepage <ArrowRight size={15}/></Link></div></div></section>
    <section className="detail-story section"><div className="container detail-story-grid"><Reveal><div><span className="section-kicker">A thoughtful approach</span><h2>Make technology<br/><em>work for people.</em></h2></div></Reveal><Reveal delay={.1}><p>{item.story}</p><p>We believe the best results come from a shared understanding of the goal, honest conversations about trade-offs and steady progress that everyone can see.</p></Reveal></div></section>
    <section className="detail-offerings section"><div className="container"><div className="section-heading heading-row"><div><span className="section-kicker">What this can look like</span><h2>Practical ideas.<br/><em>Thoughtful execution.</em></h2></div><p className="heading-aside">A starting point for the conversation. We will shape the scope around your organisation, not a fixed checklist.</p></div><div className="detail-card-grid">{item.cards.map(([title, text], i)=><Reveal key={title} delay={(i%3)*.06}><article className="detail-card"><span className="detail-card-icon">{i%4===0?<Compass size={20}/>:i%4===1?<Layers3 size={20}/>:i%4===2?<Lightbulb size={20}/>:<ShieldCheck size={20}/>}</span><span className="detail-card-index">0{i+1}</span><h3>{title}</h3><p>{text}</p></article></Reveal>)}</div></div></section>
    <section className="detail-check-section"><div className="container detail-check-grid"><div><span className="section-kicker section-kicker-light">How we keep it useful</span><h2>Clear thinking.<br/><em>Careful delivery.</em></h2></div><ul>{item.points.map(point=><li key={point}><CheckCircle2 size={19}/>{point}</li>)}</ul></div></section>
    <section className="detail-bottom"><div className="container detail-bottom-inner"><div><span className="section-kicker">Have something in mind?</span><h2>Let&apos;s make the next step<br/><em>a good one.</em></h2><p>Tell us what you are trying to improve. We will listen, ask the right questions and help you find a sensible way forward.</p></div><Link className="button button-primary" href="/#contact">Start a conversation <ArrowUpRight size={17}/></Link></div></section>
  </main><Footer/></>;
}
