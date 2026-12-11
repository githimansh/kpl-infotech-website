import Reveal from "./Reveal";

export default function Testimonials() {
  return (
    <section className="section testimonial-section">
      <div className="container testimonial-inner">
        <Reveal><div className="testimonial-mark">“</div><span className="section-kicker">Partnership matters</span><h2>We believe the best work<br />starts with <em>a good conversation.</em></h2><p>We are building lasting relationships through thoughtful work, open communication and a focus on outcomes. Ask us about our approach and relevant experience.</p><a href="#contact" className="text-link">Start a conversation <span>↗</span></a></Reveal>
        <div className="testimonial-side"><div className="testimonial-line" /><span>NO STOCK QUOTES.<br/>JUST HONEST PARTNERSHIPS.</span></div>
      </div>
    </section>
  );
}
