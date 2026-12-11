"use client";
import { FormEvent, useState } from "react";
import { ArrowUpRight, Mail, MapPin, Send, Phone, Clock3 } from "lucide-react";
import Reveal from "./Reveal";
import { company } from "@/data/site";

export default function Contact() {
  const [sent, setSent] = useState(false);
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const body = `Name: ${data.get("name")}\nEmail: ${data.get("email")}\nMobile: ${data.get("mobile")}\nMessage: ${data.get("message")}`;
    window.location.href = `mailto:${company.email}?subject=${encodeURIComponent("Website enquiry - KPL Infotech")}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }
  return <section className="contact-section" id="contact"><div className="container">
    <div className="section-topline section-topline-light"><span className="eyebrow">GET IN TOUCH</span><span className="section-index">YOUR NEXT STEP STARTS HERE</span></div>
    <div className="contact-grid"><Reveal><div className="contact-copy"><span className="section-kicker section-kicker-light">Have a challenge in mind?</span><h2>Let&apos;s start a<br/><em>conversation.</em></h2><p>Tell us about your business, software requirement or training goals. Share a few details and our team can get back to you.</p><a className="contact-email" href={`mailto:${company.email}`}>{company.email} <ArrowUpRight size={18}/></a>
      <div className="contact-facts"><div><Mail/><span><small>EMAIL</small><b>{company.email}</b></span></div><div><MapPin/><span><small>LOCATION</small><b>{company.address}</b></span></div><div><Clock3/><span><small>WORKING HOURS</small><b>Monday – Saturday · 9 AM – 6 PM</b></span></div></div>
    </div></Reveal><Reveal delay={.12}><form className="contact-panel contact-form" onSubmit={submit}><h3>Start a conversation</h3><p>Fill in the form and tell us how we can help.</p>
      <label>Full name<input name="name" required placeholder="e.g. John Doe"/></label>
      <label>Email address<input name="email" type="email" required placeholder="e.g. john@example.com"/></label>
      <label>Mobile number<input name="mobile" type="tel" required placeholder="Your contact number"/></label>
      <label>Your message<textarea name="message" required rows={4} placeholder="Tell us about your requirement, project or training enquiry..."/></label>
      <button className="button button-primary contact-button" type="submit">Submit enquiry <Send size={16}/></button>
      {sent && <small className="form-hint">Your email app should open with the enquiry prepared. Please send it to complete submission.</small>}
    </form></Reveal></div></div></section>;
}
