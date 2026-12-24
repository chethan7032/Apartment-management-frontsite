import { Link } from "react-router-dom";
import Plans from "../components/Plans";
import Seo from "../components/Seo";

export default function Pricing() {
  return (
    <>
      <Seo title="Pricing" description="Stayflow plans for PGs, hostels and apartments, priced by the number of properties and beds you run." path="/pricing" />
      <section className="band">
        <div className="wrap">
          <div className="eyebrow">Pricing</div>
          <h1 className="h2">Pay for the beds you run.</h1>
          <p className="lead">Choose a plan by the number of properties and beds you manage, and move up when you grow.</p>
          <Plans />
          <div className="cta-row" style={{ marginTop: "32px" }}>
            <Link className="btn ghost" to="/services">See setup services</Link>
          </div>
        </div>
      </section>
    </>
  );
}
