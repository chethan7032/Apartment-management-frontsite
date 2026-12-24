import CallToAction from "../components/CallToAction";
import Seo from "../components/Seo";

const SERVICES = [
  ["Moving your records", "Send us your Excel files. We add your rooms, tenants and balances."],
  ["Hosting", "We run Stayflow for you, or set it up on your own server."],
  ["Online payments", "We connect your Razorpay or Stripe account and test a payment with you."],
  ["Email reminders", "We connect your email address and set the reminder dates."],
  ["Changes for your business", "Message templates, fields and steps adjusted to how you work."],
  ["Training", "We show your staff the daily steps and stay available while you start."],
];

export default function Services() {
  return (
    <>
      <Seo title="Setup Services" description="We move your records from Excel, host Stayflow, connect payments and email, and train your staff." path="/services" />
      <section className="band">
        <div className="wrap services-grid">
          <div>
            <h1>We help you set it up</h1>
            <p className="lead">You do not have to type in every tenant or work out the settings alone.</p>
          </div>
          <dl className="portal-list">{SERVICES.map(([title, text]) => <div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}</dl>
        </div>
      </section>
      <CallToAction title="Start with one building">Move the rest when the first one is running well.</CallToAction>
    </>
  );
}
