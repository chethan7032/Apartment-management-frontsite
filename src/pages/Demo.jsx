import DemoForm from "../components/DemoForm";
import Seo from "../components/Seo";
import { CONFIG } from "../config";

export default function Demo() {
  return (
    <>
      <Seo title="Book a Free Demo" description="Ask for a free Stayflow demo for your PG, hostel, co-living home or apartments." path="/demo" />
      <section className="band">
        <div className="wrap demo-grid">
          <div>
            <h1>Book a free demo</h1>
            <p className="lead">Tell us what you manage. We will call you and show Stayflow with rooms and rents like yours.</p>
            <p className="demo-mail">You can also write to <a href={`mailto:${CONFIG.email}`}>{CONFIG.email}</a>.</p>
          </div>
          <DemoForm />
        </div>
      </section>
    </>
  );
}
