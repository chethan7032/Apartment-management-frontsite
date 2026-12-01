import { Link } from "react-router-dom";
import Seo from "../components/Seo";

const PRINCIPLES = [
  ["Clarity before complexity", "Property teams should see what matters and know the next action without learning complicated software."],
  ["Records people can trust", "Rooms, tenants, charges and payments belong in one consistent history—not across files and notebooks."],
  ["Automation with control", "Repeat work should run on schedule, while owners keep control of timing, templates and communication."],
  ["Built around real operations", "We design for the daily reality of PGs, hostels, co-living spaces and apartment portfolios."],
];

export default function About() {
  return (
    <>
      <Seo title="About Stayflow" description="Stayflow helps Indian PG, hostel, co-living and apartment operators replace fragmented records with a clear property operating system." path="/about" />
      <section className="about-hero band">
        <div className="wrap about-hero-grid">
          <div>
            <div className="eyebrow">About Stayflow</div>
            <h1>Property management should feel <em>clear, accountable and human.</em></h1>
            <p className="lead">We are building Stayflow for operators who have outgrown spreadsheets, paper registers and follow-ups that depend on memory.</p>
            <div className="cta-row"><Link className="btn primary" to="/demo">Talk to us</Link><Link className="btn ghost" to="/features">See the platform</Link></div>
          </div>
          <figure className="about-photo"><img src="/assets/images/stayflow-about-team.jpg" alt="A property owner and operations team reviewing a modern residential property" /><figcaption>Software shaped around the people who run properties every day.</figcaption></figure>
        </div>
      </section>
      <section className="band alt">
        <div className="wrap story-grid">
          <div><div className="eyebrow">Why we exist</div><h2 className="h2">The work is already difficult. The tools should not add to it.</h2></div>
          <div className="story-copy"><p>Property operators carry a lot of responsibility: filling rooms, onboarding residents, collecting rent, handling maintenance and keeping accurate records. Yet much of that work still happens across Excel files, notebooks, calls and chat groups.</p><p>Stayflow brings those moving parts into one practical system. The goal is simple: help an owner answer important questions quickly, help staff follow a consistent process and give tenants a professional experience.</p><p>We focus on the operational details that matter in Indian rental businesses—from shared beds and family tenancies to utility readings, offline payments and scheduled reminders.</p></div>
        </div>
      </section>
      <section className="band">
        <div className="wrap"><div className="eyebrow">How we build</div><h2 className="h2">Four principles guide every workflow.</h2><div className="principle-grid">{PRINCIPLES.map(([title,text], index) => <article key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{text}</p></article>)}</div></div>
      </section>
      <section className="band mission-band"><div className="wrap"><blockquote>“Give every property operator one dependable place to see the truth, complete the work and serve residents well.”</blockquote><p>Our mission at Stayflow</p></div></section>
      <section className="band final-cta"><div className="wrap"><div><div className="eyebrow light">See it in your context</div><h2>Tell us how you manage today.</h2><p>We will map your current records and show how Stayflow can simplify the work.</p></div><Link className="btn primary" to="/demo">Book a free demo →</Link></div></section>
    </>
  );
}
