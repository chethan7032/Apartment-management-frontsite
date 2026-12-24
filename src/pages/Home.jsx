import { Link } from "react-router-dom";
import BuildingDemo from "../components/BuildingDemo";
import CallToAction from "../components/CallToAction";
import Seo from "../components/Seo";
import { FEATURES } from "../data";

const COMPARE = [
  ["Is a bed free on the second floor?", "Call the building and wait", "Look at the building map"],
  ["Who has not paid this month?", "Match the register with bank messages", "Open the unpaid list"],
  ["How much electricity does Ravi owe?", "Work it out on a calculator", "It is already on his invoice"],
  ["When did we get this deposit?", "Search through old notebooks", "Open the tenant's record"],
  ["Did anyone fix the tap in 203?", "Scroll through the chat group", "Check the maintenance request"],
];

const MONTH = [
  ["1st of the month", "Invoices are created", "Each tenant gets one invoice with rent and their share of the utility bill."],
  ["Before the due date", "Reminders go out", "Tenants who have not paid get an email. Those who have paid do not."],
  ["When rent comes in", "You record the payment", "Cash, UPI or bank. The balance updates and the receipt is emailed."],
  ["End of the month", "You see what is left", "Paid, part paid and overdue, for one building or all of them."],
];

export default function Home() {
  return (
    <>
      <Seo
        title="Stayflow: PG, Hostel and Apartment Management Software"
        description="See which beds are free and who owes rent. Stayflow manages rooms, tenants, invoices, payments and reminders for PGs, hostels and apartments in India."
        path="/"
        structuredData={{ "@context": "https://schema.org", "@type": "SoftwareApplication", name: "Stayflow", applicationCategory: "BusinessApplication", operatingSystem: "Web", description: "Property management software for PG, hostel, co-living and apartment operators in India." }}
      />
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <h1>Know which bed is free and who still owes rent.</h1>
            <p className="lead">Stayflow keeps the rooms, tenants, invoices and payments of your PG, hostel or apartments in one place, so you can stop checking registers, Excel files and chat groups.</p>
            <div className="cta-row">
              <Link className="btn primary" to="/demo">Book a free demo</Link>
              <Link className="btn on-dark" to="/pricing">See prices</Link>
            </div>
          </div>
          <BuildingDemo />
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2 className="h2">The same questions, answered without the phone calls</h2>
          <div className="compare-grid">
            <figure className="photo"><img src="/assets/images/property-record-chaos.jpg" alt="A property owner checking paper registers, receipts and a phone at his desk" loading="lazy" /></figure>
            <table className="compare">
              <thead><tr><th scope="col">You need to know</th><th scope="col">With registers and Excel</th><th scope="col">With Stayflow</th></tr></thead>
              <tbody>{COMPARE.map(([question, before, after]) => (
                <tr key={question}><th scope="row">{question}</th><td data-label="With registers and Excel">{before}</td><td data-label="With Stayflow">{after}</td></tr>
              ))}</tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="band tint">
        <div className="wrap">
          <h2 className="h2">How a month of rent runs</h2>
          <p className="lead">You choose the dates. Stayflow does the repeat work.</p>
          <ol className="month">{MONTH.map(([when, title, text]) => <li key={when}><span>{when}</span><h3>{title}</h3><p>{text}</p></li>)}</ol>
        </div>
      </section>

      <section className="band">
        <div className="wrap inside-grid">
          <div>
            <h2 className="h2">Everything the building needs</h2>
            <ul className="inside">{FEATURES.map((feature) => (
              <li key={feature.id}><Link to={`/features#${feature.id}`}><b>{feature.title}</b><span>{feature.lead}</span></Link></li>
            ))}</ul>
          </div>
          <figure className="photo tall"><img src="/assets/images/stayflow-property-manager.jpg" alt="A property manager working on a laptop in the common area of a co-living home" loading="lazy" /></figure>
        </div>
      </section>

      <CallToAction title="See it with your own building">Tell us how many beds you run. We will show you the setup, and we can move your rooms and tenants over from Excel.</CallToAction>
    </>
  );
}
