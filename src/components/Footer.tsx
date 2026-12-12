
import { ArrowUpRight } from "lucide-react";
import { company, navigation } from "@/data/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-main">

          {/* Company Branding */}
          <div className="footer-brand">
            <a href="/" className="brand brand-footer">
              <img
                className="footer-brand-logo"
                src="/kpl-logo.webp"
                alt="KPL Infotech logo"
              />

              <span className="brand-copy footer-brand-copy">
                <strong>KPL INFOTECH</strong>
                <small>DIGITAL SOLUTION</small>
              </span>
            </a>

            <p>
              Building Digital
              <br />
              Solutions For Tomorrow.
            </p>
          </div>

          {/* Explore */}
          <div className="footer-links">
            <span className="footer-label">EXPLORE</span>

            {navigation.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </div>

          {/* Contact */}
          <div className="footer-links">
            <span className="footer-label">GET IN TOUCH</span>

            <a href={`mailto:${company.email}`}>{company.email}</a>
            <a href="tel:+918935914369">+91 89359 14369</a>
            <a href="https://wa.me/918935914369" target="_blank" rel="noreferrer">WhatsApp us</a>
            <span>{company.address}</span>
          </div>

          {/* CTA */}
          <div className="footer-note">
            <span className="footer-label">
              A BETTER WAY FORWARD
            </span>

            <p>
              Have a good idea?
              <br />
              We'd like to hear it.
            </p>

            <a href="/#contact" className="footer-cta">
              Start a project <ArrowUpRight size={16} />
            </a>
          </div>

        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {company.legalName}.
            All rights reserved.
          </span>

          <span>{company.address}</span>

          <a href="#home">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
