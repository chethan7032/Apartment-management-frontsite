import CallToAction from "../components/CallToAction";
import Seo from "../components/Seo";

const AUDIENCES = [
  ["PGs and hostels", "Rent by the bed", "Each sharing room has its own beds, and each bed has its own tenant, rent and dues.", ["Single, double and triple sharing, and dormitories of any size", "The room's utility bill split between the people who stayed", "Bed numbers on every tenant record", "Visitor register and complaints"]],
  ["Apartments", "Rent by the unit", "One household takes the whole flat, with one main tenant and their family on record.", ["Family members and emergency contacts", "Rent and utilities on one invoice", "Notices for the whole building", "Lease end dates you can see coming"]],
  ["Co-living and mixed portfolios", "Run both together", "Keep PGs and apartments under one login, and give each manager only their own building.", ["A different setup for each property", "One view across all of them", "Separate staff access for each building", "Each property can use its own payment account"]],
];

export default function ForBusiness() {
  return (
    <>
      <Seo title="Software for PGs, Hostels and Apartments" description="Stayflow rents by the bed for PGs and hostels, by the unit for apartments, and runs both for mixed portfolios." path="/for-pg-hostels" />
      <section className="band page-top">
        <div className="wrap">
          <h1>Made for how you rent</h1>
          <p className="lead">A PG and an apartment block are not run the same way, so Stayflow does not treat them the same.</p>
        </div>
      </section>
      <div className="wrap feature-list">
        {AUDIENCES.map(([name, how, text, points]) => (
          <section key={name}>
            <div><h2>{name}</h2><p><b>{how}.</b> {text}</p></div>
            <ul className="ticks">{points.map((point) => <li key={point}>{point}</li>)}</ul>
          </section>
        ))}
      </div>
      <CallToAction title="Tell us what you run">We will set up a sample of your building for the demo.</CallToAction>
    </>
  );
}
