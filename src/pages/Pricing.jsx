import CallToAction from "../components/CallToAction";
import Plans from "../components/Plans";
import Seo from "../components/Seo";

export default function Pricing() {
  return (
    <>
      <Seo title="Pricing" description="Stayflow plans for PGs, hostels and apartments, priced by the number of properties and beds you run." path="/pricing" />
      <section className="band">
        <div className="wrap">
          <h1>Pay for the beds you run</h1>
          <p className="lead">Choose a plan by the number of properties and beds you manage, and move up when you grow.</p>
          <Plans />
        </div>
      </section>
      <CallToAction title="Not sure which plan you need?">Tell us your number of beds and we will suggest one on the call.</CallToAction>
    </>
  );
}
