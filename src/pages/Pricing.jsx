import CallToAction from "../components/CallToAction";
import Plans from "../components/Plans";
import Seo from "../components/Seo";

export default function Pricing() {
  return (
    <>
      <Seo title="Pricing" description="Stayflow plans for PGs, hostels and apartments, from ₹15 per bed a month." path="/pricing" />
      <section className="band">
        <div className="wrap">
          <h1>Pay for the beds you run</h1>
          <p className="lead">Choose a plan by the work you want to hand over. The price follows your number of beds.</p>
          <Plans />
        </div>
      </section>
      <CallToAction title="Not sure which plan you need?">Tell us how you run your place and we will suggest one on the call.</CallToAction>
    </>
  );
}
