import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Solutions from "@/components/Solutions";
import Industries from "@/components/Industries";
import Projects from "@/components/Projects";
import WhyUs from "@/components/WhyUs";
import Process from "@/components/Process";
import Engagement from "@/components/Engagement";
import TechStack from "@/components/TechStack";
import Insights from "@/components/Insights";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <div className="capability-ribbon"><div className="container ribbon-inner"><span>STRATEGY</span><b>✳</b><span>DESIGN</span><b>✳</b><span>ENGINEERING</span><b>✳</b><span>INTEGRATION</span><b>✳</b><span>SUPPORT</span></div></div>
        <section className="company-photo-section"><div className="container company-photo-grid"><div className="company-photo-frame"><img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=85" alt="Technology team collaborating around a laptop" loading="lazy"/></div><div className="company-photo-copy"><span className="section-kicker">PEOPLE, PROCESS & PROGRESS</span><h2>Good technology starts with understanding <em>people.</em></h2><p>We work closely with businesses to understand the day-to-day challenges behind every requirement. From planning and development to implementation and support, our focus is on software that is useful, dependable and easier to work with.</p><a className="text-link" href="/about">Get to know KPL Infotech ↗</a></div></div></section>
        <section className="home-pathways"><div className="container"><div className="home-pathways-intro"><span className="section-kicker">GROW WITH KPL INFOTECH</span><h2>Technology for business.<br/><em>Skills for tomorrow.</em></h2><p>Whether you are improving business operations or starting your technology career, find the right path with KPL Infotech.</p></div><div className="home-pathway-grid"><a href="/services"><span>01 / BUSINESS</span><h3>ERP & Web Development</h3><p>Modern software, websites and digital systems built around your business needs.</p><b>Explore services ↗</b></a><a href="/industrial-training"><span>02 / STUDENTS</span><h3>Industrial Training</h3><p>Practical learning and project experience for B.Tech, BCA and MCA students.</p><b>Explore training ↗</b></a><a href="/career"><span>03 / CAREERS</span><h3>Join Our Team</h3><p>Explore internship and full-time opportunities across technology and business roles.</p><b>Explore current opportunities ↗</b></a></div></div></section>
        <About />
        <Services />
        <Solutions />
        <Industries />
        <Projects />
        <WhyUs />
        <Process />
        <Engagement />
        <TechStack />
        <Insights />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
