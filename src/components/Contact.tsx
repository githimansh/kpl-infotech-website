
"use client";

import { FormEvent } from "react";
import {
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
  MessageCircle,
  Clock3,
} from "lucide-react";

import Reveal from "./Reveal";
import { company } from "@/data/site";

const WHATSAPP_NUMBER = "918935914369";

export default function Contact() {

  // Send enquiry through WhatsApp
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const data = new FormData(e.currentTarget);

    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const mobile = String(data.get("mobile") || "").trim();
    const message = String(data.get("message") || "").trim();

    const enquiry = [
      "Hello KPL Infotech, I would like to enquire about your services.",
      name ? `Name: ${name}` : "",
      email ? `Email: ${email}` : "",
      mobile ? `Mobile: ${mobile}` : "",
      message ? `Enquiry: ${message}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    const whatsappUrl =
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(enquiry)}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  }

  // Send enquiry through email
  function sendEmail() {
    const subject = "Website Enquiry - KPL Infotech";

    const body = [
      "Hello KPL Infotech,",
      "",
      "I would like to enquire about your services.",
      "Please contact me.",
      "",
    ].join("\n");

    const emailUrl =
      `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.location.href = emailUrl;
  }

  return (
    <section className="contact-section" id="contact">
      <div className="container">

        <div className="section-topline section-topline-light">
          <span className="eyebrow">GET IN TOUCH</span>
          <span className="section-index">
            YOUR NEXT STEP STARTS HERE
          </span>
        </div>

        <div className="contact-grid">

          {/* Contact information */}
          <Reveal>
            <div className="contact-copy">

              <span className="section-kicker section-kicker-light">
                Have a challenge in mind?
              </span>

              <h2>
                Let&apos;s start a
                <br />
                <em>conversation.</em>
              </h2>

              <p>
                Tell us about your business, software requirement or training
                goals. Share a few details or send a general enquiry directly.
              </p>

              <a
                className="contact-email"
                href={`mailto:${company.email}`}
              >
                {company.email}
                <ArrowUpRight size={18} />
              </a>

              <div className="contact-facts">

                <div>
                  <Mail />
                  <span>
                    <small>EMAIL</small>
                    <b>{company.email}</b>
                  </span>
                </div>

                <div>
                  <Phone />
                  <span>
                    <small>PHONE / WHATSAPP</small>
                    <b>+91 89359 14369</b>
                  </span>
                </div>

                <div>
                  <MapPin />
                  <span>
                    <small>LOCATION</small>
                    <b>{company.address}</b>
                  </span>
                </div>

                <div>
                  <Clock3 />
                  <span>
                    <small>WORKING HOURS</small>
                    <b>Monday – Saturday · 9 AM – 6 PM</b>
                  </span>
                </div>

              </div>
            </div>
          </Reveal>

          {/* Enquiry form */}
          <Reveal delay={0.12}>
            <form
              className="contact-panel contact-form"
              onSubmit={submit}
            >

              <h3>Start a conversation</h3>

              <p>
                All fields are optional. You can send a general enquiry
                without filling in the form.
              </p>

              <label>
                Full name
                <input
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="e.g. John Doe"
                />
              </label>

              <label>
                Email address
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="e.g. john@example.com"
                />
              </label>

              <label>
                Mobile number
                <input
                  name="mobile"
                  type="tel"
                  autoComplete="tel"
                  placeholder="Your contact number"
                />
              </label>

              <label>
                Your message
                <textarea
                  name="message"
                  rows={4}
                  placeholder="Tell us about your requirement, project or training enquiry..."
                />
              </label>

              <button
                className="button button-primary contact-button"
                type="submit"
              >
                Send enquiry on WhatsApp
                <MessageCircle size={17} />
              </button>

              <button
                className="contact-email-submit"
                type="button"
                onClick={sendEmail}
              >
                Or send an email
                <Mail size={16} />
              </button>

              <small className="form-hint">
                WhatsApp will open with your enquiry ready to send.
                Review it and tap Send in WhatsApp.
              </small>

            </form>
          </Reveal>

        </div>
      </div>
    </section>
  );
}
