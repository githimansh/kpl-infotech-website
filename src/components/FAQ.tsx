"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import Reveal from "./Reveal";

const faqs = [
  { q: "What kind of software projects does KPL Infotech work on?", a: "We work on custom web applications, business management systems, ERP platforms, mobile applications, workflow automation and ongoing product improvements. The best starting point is a conversation about your users and business goals." },
  { q: "Can you build software for a specific industry?", a: "Yes. We can shape software around sector-specific workflows such as education administration, healthcare operations, retail and commerce, and professional services. Scope is defined around your actual process." },
  { q: "Do you work with startups as well as established businesses?", a: "Yes. We can support a focused first release, an internal business tool or a longer product roadmap. The engagement model depends on the stage, scope and team you need." },
  { q: "How do you estimate project cost and timeline?", a: "We first clarify requirements, users, integrations and priorities. After that discovery, we can propose a phased scope with indicative milestones and a transparent estimate. We avoid promising a fixed timeline before understanding the work." },
  { q: "Do you provide support after launch?", a: "Yes. We can discuss maintenance, monitoring, bug fixes, enhancements and ongoing technical support as part of the project or a separate support arrangement." }
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="section faq-section" id="faq">
      <div className="container faq-layout">
        <Reveal><div><span className="section-kicker">A few useful answers</span><h2 className="faq-title">Questions before<br/><em>the first conversation?</em></h2><p className="faq-intro">Here are a few things teams often want to know before starting a software project with us.</p></div></Reveal>
        <div className="faq-list">{faqs.map((faq,i)=><Reveal key={faq.q} delay={i*.04}><article className={`faq-item ${open===i?"faq-open":""}`}><button onClick={()=>setOpen(open===i?null:i)} aria-expanded={open===i}><span>{faq.q}</span><ChevronDown size={18}/></button>{open===i&&<p>{faq.a}</p>}</article></Reveal>)}</div>
      </div>
    </section>
  );
}
