import CallToAction from "../components/CallToAction";
import Seo from "../components/Seo";
import { FEATURES } from "../data";

export default function Features() {
  return (
    <>
      <Seo title="Features" description="Rooms and beds, tenants, monthly billing, payments, email reminders, maintenance, staff access and reports for PGs, hostels and apartments." path="/features" />
      <section className="band page-top">
        <div className="wrap">
          <h1>What Stayflow does for you</h1>
          <p className="lead">From the first room you add to the last receipt of the month.</p>
        </div>
      </section>
      <div className="wrap feature-list">
        {FEATURES.map((feature) => (
          <section key={feature.id} id={feature.id}>
            <div><h2>{feature.title}</h2><p>{feature.lead}</p></div>
            <ul className="ticks">{feature.points.map((point) => <li key={point}>{point}</li>)}</ul>
          </section>
        ))}
      </div>
      <CallToAction title="Not sure it fits your building?">Tell us how you work today and we will show you those exact steps in Stayflow.</CallToAction>
    </>
  );
}
