import { useState } from "react";
import { Link } from "react-router-dom";
import Seo from "../components/Seo";
import { FEATURES } from "../data";

export default function Features() {
  const [selected, setSelected] = useState(FEATURES[0].id);
  const feature = FEATURES.find((item) => item.id === selected);
  return (
    <>
      <Seo title="Property Management Features" description="Explore Stayflow features for properties, tenants, billing, maintenance, automation and reporting." path="/features" />
      <section className="band page-hero">
        <div className="wrap">
          <div className="eyebrow">Features</div>
          <h1 className="h2">Replace fragmented work with one connected operation.</h1>
          <p className="lead">From the first room setup to the latest rent receipt, Stayflow keeps every record connected and every next step visible.</p>
          <div className="feature-outcomes" aria-label="Key outcomes">
            <div><span>01</span><b>Know every vacancy</b><small>Live room and bed availability</small></div>
            <div><span>02</span><b>Track every rupee</b><small>Invoices, payments and balances</small></div>
            <div><span>03</span><b>Follow every issue</b><small>Maintenance and communication</small></div>
          </div>
        </div>
      </section>
      <section className="band alt">
        <div className="wrap">
          <div className="eyebrow">Explore the platform</div>
          <h2 className="h2">Choose an area to see what is included.</h2>
          <div className="tabs" role="tablist" aria-label="Feature areas">
            {FEATURES.map((item) => (
              <button key={item.id} role="tab" className="tab" aria-selected={item.id === selected} onClick={() => setSelected(item.id)}>
                {item.tab}
              </button>
            ))}
          </div>
          <div className="panel" role="tabpanel">
            <div><span className="panel-number">0{FEATURES.findIndex((item) => item.id === selected) + 1}</span><h3>{feature.title}</h3><p className="lead">{feature.lead}</p></div>
            <ul className="points">{feature.points.map((point) => <li key={point}>{point}</li>)}</ul>
          </div>
        </div>
      </section>
      <section className="band final-cta"><div className="wrap"><div><div className="eyebrow light">See the complete flow</div><h2>One demo, built around your property.</h2><p>Tell us what you manage and where the work is getting stuck.</p></div><Link className="btn primary" to="/demo">Book a free demo →</Link></div></section>
    </>
  );
}
