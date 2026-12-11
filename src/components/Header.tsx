"use client";

import { useState } from "react";
import {
  ArrowRight, ArrowUpRight, ChevronDown, Code2, Layers3, Sparkles,
  Smartphone, Cloud, Palette, GraduationCap, HeartPulse, ShoppingBag,
  Building2, BriefcaseBusiness, Menu, X, MoveUpRight, Workflow,
  MonitorSmartphone, ShieldCheck, Compass, BookOpen, Users, MessageCircle
} from "lucide-react";
import { company } from "@/data/site";

const menus = {
  services: {
    eyebrow: "WHAT WE DO",
    title: "Technology that moves your business forward.",
    description: "From the first product idea to the systems that run your operations, we bring the right people and technology together.",
    groups: [
      {
        title: "Build digital products",
        links: [
          { icon: Code2, title: "Custom Software", text: "Purpose-built platforms for the way you work.", href: "/services" },
          { icon: MonitorSmartphone, title: "Web Development", text: "Fast websites and powerful web applications.", href: "/services" },
          { icon: Smartphone, title: "Mobile Applications", text: "Useful experiences for customers and teams.", href: "/services" }
        ]
      },
      {
        title: "Transform operations",
        links: [
          { icon: Layers3, title: "ERP & Business Systems", text: "Connect people, processes and information.", href: "/solutions" },
          { icon: Workflow, title: "AI & Automation", text: "Make repetitive work simpler and smarter.", href: "/services" },
          { icon: Cloud, title: "Cloud & DevOps", text: "Deploy, scale and maintain with confidence.", href: "/services" }
        ]
      },
      {
        title: "Design & improve",
        links: [
          { icon: Palette, title: "UI/UX Design", text: "Clear, accessible and thoughtful interfaces.", href: "/services" },
          { icon: ShieldCheck, title: "Quality Engineering", text: "Testing and quality built into delivery.", href: "/services" },
          { icon: MessageCircle, title: "Maintenance & Support", text: "A reliable team after your launch.", href: "/#contact" }
        ]
      }
    ],
    feature: {
      label: "LET'S BUILD SOMETHING USEFUL",
      title: "Have a challenge in mind?",
      text: "Tell us what you want to improve. We’ll help shape a practical next step.",
      cta: "Discuss your project",
      href: "/#contact"
    }
  },
  solutions: {
    eyebrow: "SOLUTIONS BY BUSINESS NEED",
    title: "Make the everyday work better.",
    description: "Practical digital systems designed around real teams, workflows and customer experiences.",
    groups: [
      {
        title: "Business platforms",
        links: [
          { icon: GraduationCap, title: "School & Coaching ERP", text: "Admissions, fees, attendance and parent communication.", href: "/solutions" },
          { icon: HeartPulse, title: "Healthcare Workflows", text: "Connected operational tools for healthcare teams.", href: "/solutions" },
          { icon: ShoppingBag, title: "Retail & Commerce", text: "Digital storefronts, orders and business operations.", href: "/solutions" }
        ]
      },
      {
        title: "Digital acceleration",
        links: [
          { icon: Building2, title: "Business Management", text: "Bring everyday operations into one clear system.", href: "/solutions" },
          { icon: Sparkles, title: "AI Assistants", text: "Help teams find information and complete tasks.", href: "/services" },
          { icon: BriefcaseBusiness, title: "Customer Portals", text: "Self-service experiences for your customers.", href: "/solutions" },
          { icon: Workflow, title: "CRM & Workflow Tools", text: "Keep leads, tasks and approvals connected.", href: "/solutions" }
        ]
      }
    ],
    feature: {
      label: "BUILT AROUND YOUR BUSINESS",
      title: "Not sure what you need yet?",
      text: "We can map your process, identify opportunities and recommend a sensible solution.",
      cta: "Explore an idea",
      href: "/#contact"
    }
  },
  industries: {
    eyebrow: "INDUSTRIES WE SUPPORT",
    title: "Technology with context.",
    description: "We start with how your industry works, then build around the people and processes that matter.",
    groups: [
      {
        title: "Our focus areas",
        links: [
          { icon: GraduationCap, title: "Education", text: "Schools, institutes and coaching businesses.", href: "/industries" },
          { icon: HeartPulse, title: "Healthcare", text: "Hospital and healthcare operations.", href: "/industries" },
          { icon: ShoppingBag, title: "Retail & E-commerce", text: "Retailers, sellers and digital commerce.", href: "/industries" }
        ]
      },
      {
        title: "More sectors",
        links: [
          { icon: Building2, title: "Professional Services", text: "Service-led and consulting businesses.", href: "/industries" },
          { icon: BriefcaseBusiness, title: "Startups & SMEs", text: "Growing teams building their next chapter.", href: "/industries" },
          { icon: Cloud, title: "Operations & Logistics", text: "Teams coordinating complex daily work.", href: "/industries" },
          { icon: Building2, title: "Manufacturing & Real Estate", text: "Operational tools for asset-led businesses.", href: "/industries" }
        ]
      }
    ],
    feature: {
      label: "YOUR INDUSTRY. YOUR WORKFLOW.",
      title: "Every business is different.",
      text: "Let's talk about the way your team works and where technology can help.",
      cta: "Talk to our team",
      href: "/#contact"
    }
  },
  about: {
    eyebrow: "ABOUT KPL INFOTECH",
    title: "A practical technology partner, focused on meaningful outcomes.",
    description: "Get to know our approach to software delivery, collaboration and long-term support.",
    groups: [{ title: "Get to know us", links: [
      { icon: Compass, title: "Who We Are", text: "Our story, purpose and values.", href: "/about" },
      { icon: Users, title: "How We Work", text: "A clear, collaborative delivery process.", href: "/about#process" },
      { icon: BookOpen, title: "Our Approach", text: "From understanding needs to ongoing support.", href: "/about#approach" }
    ]}],
    feature: { label: "LET'S GET ACQUAINTED", title: "Good partnerships start with clarity.", text: "Tell us what you are looking to build or improve.", cta: "Meet KPL Infotech", href: "/about" }
  },
  work: {
    eyebrow: "OUR WORK & CAPABILITIES",
    title: "Digital work shaped around real-world needs.",
    description: "Explore the kinds of systems and experiences KPL Infotech helps organisations plan, build and improve.",
    groups: [{ title: "Explore our work", links: [
      { icon: Layers3, title: "ERP & Business Platforms", text: "Connected systems for everyday operations.", href: "/#work" },
      { icon: GraduationCap, title: "Education Solutions", text: "School, college and coaching workflows.", href: "/#work" },
      { icon: HeartPulse, title: "Healthcare Solutions", text: "Digital tools for hospital operations.", href: "/#work" },
      { icon: MonitorSmartphone, title: "Web & Application Development", text: "Websites and applications built for users.", href: "/#work" }
    ]}],
    feature: { label: "HAVE A PROJECT IN MIND?", title: "Let's make your next idea useful.", text: "Share your goals and we'll discuss a practical way forward.", cta: "Discuss a project", href: "/#contact" }
  },
  training: {
    eyebrow: "INDUSTRIAL TRAINING",
    title: "Build practical skills with guided project experience.",
    description: "Training pathways for B.Tech, BCA and MCA students, with learning tracks across modern software and cloud technologies.",
    groups: [{ title: "Training pathways", links: [
      { icon: Code2, title: "Full Stack & Java Development", text: "Frontend, backend, APIs and databases.", href: "/industrial-training" },
      { icon: Sparkles, title: "AI & Machine Learning", text: "Foundations, data and applied AI projects.", href: "/industrial-training" },
      { icon: Cloud, title: "AWS & DevOps", text: "Cloud fundamentals, Docker and CI/CD.", href: "/industrial-training" },
      { icon: Smartphone, title: "Python, React & Mobile", text: "Popular development tools and frameworks.", href: "/industrial-training" }
    ]}],
    feature: { label: "FOR STUDENTS & COLLEGES", title: "Find a learning path that fits.", text: "Ask about individual training, college batches and academic tie-ups.", cta: "Explore training", href: "/industrial-training" }
  },
  careers: {
    eyebrow: "CAREERS AT KPL INFOTECH",
    title: "Bring your curiosity. Build your next chapter.",
    description: "Explore on-site internship and full-time opportunities across software development and related roles.",
    groups: [{ title: "Explore opportunities", links: [
      { icon: GraduationCap, title: "Internship Opportunities", text: "Learn through guided tasks and project work.", href: "/career" },
      { icon: BriefcaseBusiness, title: "Full-time Roles", text: "Explore roles across our technology teams.", href: "/career" },
      { icon: Users, title: "Application Process", text: "See available roles and submit your profile.", href: "/career" }
    ]}],
    feature: { label: "READY FOR YOUR NEXT STEP?", title: "Let's build something meaningful together.", text: "Browse current openings and apply for a role that matches your skills.", cta: "View open roles", href: "/career" }
  },
  company: {
    eyebrow: "DISCOVER KPL INFOTECH",
    title: "Digital solutions for businesses. Practical skills for students.",
    description: "A team-minded approach to solving business problems with dependable software and clear communication.",
    groups: [
      {
        title: "Discover KPL Infotech",
        links: [
          { icon: Compass, title: "About Us", text: "Our approach, values and way of working.", href: "/about" },
          { icon: Users, title: "How We Work", text: "A transparent path from idea to launch.", href: "/about#process" },
          { icon: BookOpen, title: "Insights", text: "Useful perspectives for digital decisions.", href: "/about#insights" },
          { icon: GraduationCap, title: "Industrial Training", text: "Practical programs for B.Tech, BCA and MCA students.", href: "/industrial-training" },
          { icon: BriefcaseBusiness, title: "Our Work", text: "Explore ERP, education and digital project capabilities.", href: "/#work" },
          { icon: Users, title: "Careers", text: "Explore on-site internships and full-time roles.", href: "/career" }
        ]
      }
    ],
    feature: {
      label: "BASED IN NOIDA. OPEN TO THE WORLD.",
      title: "Good work starts with a conversation.",
      text: "Meet a responsive team that cares about the details and the outcome.",
      cta: "Contact KPL Infotech",
      href: "/#contact"
    }
  }
};

type MenuKey = keyof typeof menus;

export default function Header() {
  const [activeMenu, setActiveMenu] = useState<MenuKey | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<MenuKey | null>(null);

  const closeAll = () => {
    setActiveMenu(null);
    setMobileOpen(false);
    setMobileSection(null);
  };

  return (
    <header className="site-header" onMouseLeave={() => setActiveMenu(null)}>
      <div className="topline">
        <div className="container topline-inner">
          <span>Digital products. Better business.</span>
          <div><span>Delhi, India</span><i /> <a href={`mailto:${company.email}`}>{company.email}</a></div>
        </div>
      </div>
      
<div className="container nav-wrap">
  {/* Brand Logo */}
<a
  href="/"
  className="brand"
  aria-label={`${company.name} home`}
  onClick={closeAll}
>
  <span className="brand-mark">
    <img
      className="brand-logo"
      src="/kpl-logo.webp"
      alt="KPL Infotech logo"
    />
  </span>

  <span className="brand-logo-k">
    <strong>KPL INFOTECH</strong>
    <small>DIGITAL SOLUTION</small>
  </span>
</a>

  {/* Desktop Navigation */}
  <nav className="nav-links" aria-label="Main navigation">
    {(
      ["services", "solutions", "industries", "about", "work", "training", "careers"] as MenuKey[]
    ).map((key) => (
      <button
        key={key}
        className={`nav-trigger ${activeMenu === key ? "active" : ""}`}
        aria-expanded={activeMenu === key}
        onMouseEnter={() => setActiveMenu(key)}
        onClick={() =>
          setActiveMenu(activeMenu === key ? null : key)
        }
      >
        {{
          services: "Our Services",
          solutions: "Solutions",
          industries: "Industries",
          about: "About Us",
          work: "Our Work",
          training: "Industrial Training",
          careers: "Careers",
          company: "Company"
        }[key]}

        <ChevronDown size={14} />
      </button>
    ))}

    {/* Company Dropdown */}
    <button
      className={`nav-trigger ${activeMenu === "company" ? "active" : ""}`}
      aria-expanded={activeMenu === "company"}
      onMouseEnter={() => setActiveMenu("company")}
      onClick={() =>
        setActiveMenu(activeMenu === "company" ? null : "company")
      }
    >
      Company <ChevronDown size={14} />
    </button>
  </nav>

  {/* Contact Button */}
  <a className="button button-nav" href="/#contact">
    Let's talk <ArrowUpRight size={15} />
  </a>

  {/* Mobile Menu Toggle */}
  <button
    className="menu-toggle"
    aria-label={mobileOpen ? "Close menu" : "Open menu"}
    onClick={() => setMobileOpen(!mobileOpen)}
  >
    {mobileOpen ? <X /> : <Menu />}
  </button>
</div>


      {activeMenu && (
        <div className="mega-shell">
          <div className="mega-menu container">
            <div className="mega-intro">
              <span className="mega-eyebrow">{menus[activeMenu].eyebrow}</span>
              <h2>{menus[activeMenu].title}</h2>
              <p>{menus[activeMenu].description}</p>
              <a href="/#contact" className="mega-all-link" onClick={closeAll}>Talk to a specialist <ArrowUpRight size={15}/></a>
            </div>
            <div className={`mega-groups mega-groups-${menus[activeMenu].groups.length}`}>
              {menus[activeMenu].groups.map((group) => (
                <div className="mega-group" key={group.title}>
                  <h3>{group.title}</h3>
                  {group.links.map((link) => {
                    const Icon = link.icon;
                    return (
                      <a className="mega-link" href={link.href} key={link.title} onClick={closeAll}>
                        <span className="mega-link-icon"><Icon size={17}/></span>
                        <span><strong>{link.title}</strong><small>{link.text}</small></span>
                        <ArrowUpRight className="mega-link-arrow" size={15}/>
                      </a>
                    );
                  })}
                </div>
              ))}
            </div>
            <a className="mega-feature" href={menus[activeMenu].feature.href} onClick={closeAll}>
              <span className="mega-feature-kicker">{menus[activeMenu].feature.label}</span>
              <strong>{menus[activeMenu].feature.title}</strong>
              <span className="mega-feature-copy">{menus[activeMenu].feature.text}</span>
              <span className="mega-feature-cta">{menus[activeMenu].feature.cta} <ArrowRight size={16}/></span>
              <span className="mega-feature-orb"/>
            </a>
          </div>
        </div>
      )}

      {mobileOpen && (
        <div className="mobile-nav">
          {(["services", "solutions", "industries", "about", "work", "training", "careers", "company"] as MenuKey[]).map((key) => (
            <div className="mobile-nav-group" key={key}>
              <button onClick={() => setMobileSection(mobileSection === key ? null : key)}>
                {{ services: "Our Services", solutions: "Solutions", industries: "Industries", about: "About Us", work: "Our Work", training: "Industrial Training", careers: "Careers", company: "Company" }[key]}
                <ChevronDown className={mobileSection === key ? "rotated" : ""} size={17}/>
              </button>
              {mobileSection === key && (
                <div className="mobile-subnav">
                  {menus[key].groups.flatMap(group => group.links).map(link => (
                    <a key={link.title} href={link.href} onClick={closeAll}>{link.title}<ArrowUpRight size={14}/></a>
                  ))}
                </div>
              )}
            </div>
          ))}
          <a className="button button-nav mobile-contact" href="/#contact" onClick={closeAll}>Let&apos;s talk <ArrowUpRight size={15}/></a>
        </div>
      )}
    </header>
  );
}
