"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Check, Code2, Layers3, Sparkles } from "lucide-react";
import { company } from "@/data/site";

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-noise"/>
      <div className="hero-glow hero-glow-a"/>
      <div className="hero-glow hero-glow-b"/>
      <div className="container hero-content">
        <motion.div className="hero-copy" initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .75 }}>
          <div className="hero-kicker"><span className="live-dot"/>DIGITAL SOLUTIONS</div>
          <h1>Building Digital<br/><span>Solutions</span> For<br/>Tomorrow.</h1>
          <p className="hero-description">KPL Infotech provides ERP software, professional web development services and practical industrial training programs to help businesses and students grow with modern technology.</p>
          <div className="hero-actions">
            <a href="#contact" className="button button-primary">Discuss your project <ArrowUpRight size={18}/></a>
            <a href="#services" className="text-link text-link-light">Explore our services <ArrowDown size={16}/></a>
          </div>
          <div className="hero-meta">
            <div><strong>ERP & Web</strong><span>Business solutions</span></div><i/>
            <div><strong>Delhi, India</strong><span>Our home base</span></div><i/>
            <div><strong>Hands-on</strong><span>Industry training</span></div>
          </div>
        </motion.div>

        <motion.div className="hero-showcase" initial={{ opacity: 0, scale: .94, x: 20 }} animate={{ opacity: 1, scale: 1, x: 0 }} transition={{ duration: .9, delay: .12 }}>
          <div className="showcase-backdrop"/>
          <div className="showcase-ring ring-one"/><div className="showcase-ring ring-two"/>
          <div className="showcase-card">
            <div className="showcase-card-head"><span className="showcase-dot"/><span>YOUR NEXT DIGITAL MOVE</span><span className="showcase-menu">•••</span></div>
            <div className="showcase-title">Ideas into<br/><em>impact.</em></div>
            <div className="showcase-sub">A connected approach to building what&apos;s next.</div>
            <div className="showcase-progress"><span/><span/><span/><span/></div>
            <div className="showcase-items">
              <div><span className="showcase-icon purple"><Code2 size={16}/></span><span><b>Build</b><small>Digital products</small></span><Check size={15}/></div>
              <div><span className="showcase-icon blue"><Layers3 size={16}/></span><span><b>Connect</b><small>Business systems</small></span><Check size={15}/></div>
              <div><span className="showcase-icon orange"><Sparkles size={16}/></span><span><b>Improve</b><small>Smarter workflows</small></span><Check size={15}/></div>
            </div>
          </div>
          <div className="showcase-sticker sticker-top"><span>✳</span><b>BUILT<br/>TO DELIVER</b></div>
          <div className="showcase-sticker sticker-bottom"><span className="sticker-check"><Check size={15}/></span><b>BUILT FOR<br/>WHAT&apos;S NEXT</b></div>
          <div className="showcase-orbit-label">KPL INFOTECH / DIGITAL FUTURE</div>
        </motion.div>
      </div>
      <div className="hero-bottom"><span>SCROLL TO DISCOVER</span><span className="hero-bottom-line"/></div>
    </section>
  );
}
