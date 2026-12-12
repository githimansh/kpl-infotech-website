
"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="hero hero-clean" id="home">
      <div className="container hero-clean-inner">

        {/* Left content */}
        <motion.div
          className="hero-clean-copy"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="hero-clean-label">
            KPL INFOTECH · DIGITAL SOLUTIONS
          </span>

          <h1>
            Building Digital
            <br />
            Solutions For
            <br />
            Tomorrow.
          </h1>

          <p>
            KPL Infotech provides ERP software, professional web development
            services and practical industrial training programs to help
            businesses and students grow with modern technology.
          </p>

          {/* Hero actions */}
          <div className="hero-clean-actions">
            <a
              href="/services"
              className="hero-clean-button"
              aria-label="Explore KPL Infotech services"
            >
              Explore Services
              <ArrowUpRight size={17} />
            </a>

            <a
              href="#contact"
              className="hero-clean-contact"
              aria-label="Contact KPL Infotech"
            >
              Contact Us
              <ArrowUpRight size={17} />
            </a>
          </div>
        </motion.div>

        {/* Right image collage */}
        <motion.div
          className="hero-clean-gallery"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          <div className="hero-gallery-top">
            <div className="hero-photo hero-photo-code">
              <img
                src="/images/hero-development.jpg"
                alt="Software development workspace"
              />
            </div>

            <div className="hero-photo hero-photo-team">
              <img
                src="/images/hero-team.jpg"
                alt="Technology team working together"
              />
            </div>
          </div>

          <div className="hero-photo hero-photo-meeting">
            <img
              src="/images/hero-meeting.jpg"
              alt="Business technology planning meeting"
            />
          </div>
        </motion.div>

      </div>
    </section>
  );
}
