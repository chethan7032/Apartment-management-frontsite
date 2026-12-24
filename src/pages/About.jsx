import CallToAction from "../components/CallToAction";
import Seo from "../components/Seo";

const PRINCIPLES = [
  ["Show the answer first", "An owner should see free beds and unpaid rent without learning complicated software."],
  ["One record for each fact", "A room, a tenant or a payment is written once, and every screen uses it."],
  ["Automatic, but yours to control", "Invoices and reminders run on schedule. You set the dates and can switch them off."],
];

export default function About() {
  return (
    <>
      <Seo title="About Stayflow" description="Why we are building Stayflow for people who run PGs, hostels, co-living homes and apartments in India." path="/about" />
      <section className="band">
        <div className="wrap about-grid">
          <div>
            <h1>We build for the people who run the building</h1>
            <div className="prose">
              <p>Running a PG or an apartment block means filling rooms, collecting rent, getting things fixed and keeping records. Much of that still happens in Excel files, notebooks, phone calls and chat groups.</p>
              <p>Stayflow puts it in one system. Owners get answers quickly, staff follow the same steps, and tenants always know what they owe.</p>
              <p>We work on the details of renting in India: shared beds, families in one flat, utility bills split between roommates, and rent paid in cash as often as online.</p>
            </div>
          </div>
          <figure className="photo tall"><img src="/assets/images/stayflow-about-team.jpg" alt="A property owner and two team members looking at a tablet outside an apartment building" /></figure>
        </div>
      </section>
      <section className="band tint">
        <div className="wrap services-grid">
          <h2 className="h2">How we decide what to build</h2>
          <dl className="portal-list">{PRINCIPLES.map(([title, text]) => <div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}</dl>
        </div>
      </section>
      <CallToAction title="Tell us how you run your property">Your daily problems decide what we build next.</CallToAction>
    </>
  );
}
