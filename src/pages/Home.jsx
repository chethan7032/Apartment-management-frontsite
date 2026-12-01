import { useState } from "react";
import { Link } from "react-router-dom";
import Seo from "../components/Seo";
import { FEATURES } from "../data";

const PAINS = [
  { icon: "XL", title: "Too many Excel sheets", problem: "Occupancy, rent and meter readings live in different files.", outcome: "One live record connects every property, room, tenant and charge." },
  { icon: "BK", title: "Paper registers everywhere", problem: "Finding an old payment or tenant detail takes time.", outcome: "Searchable tenant histories replace notebooks and loose receipts." },
  { icon: "₹", title: "Awkward rent follow-ups", problem: "You repeatedly call or message tenants to ask for payment.", outcome: "Invoices, due dates and scheduled reminders make follow-up consistent." },
  { icon: "?", title: "No clear answer", problem: "Staff cannot quickly say which bed is free or who still owes rent.", outcome: "Live dashboards show occupancy, dues and work needing attention." },
  { icon: "WA", title: "Operations lost in chats", problem: "Complaints, notices and updates disappear in busy groups.", outcome: "Maintenance, announcements and communication stay connected to records." },
  { icon: "ID", title: "Documents in folders", problem: "IDs, agreements and family details are hard to control safely.", outcome: "Private documents use property and role-based access." },
];

const OUTCOMES = [
  ["01", "Know what is happening", "See occupied rooms, available beds, unpaid invoices and open work without calling your staff."],
  ["02", "Collect with consistency", "Generate invoices, record every payment and send reminders from a repeatable process."],
  ["03", "Keep a reliable history", "Move tenants in and out while preserving leases, documents, payments and communication."],
];

function ProductSnapshot() {
  return (
    <div className="product-snapshot" aria-label="Illustration of the Stayflow operations dashboard">
      <div className="snapshot-top"><span><i />Stayflow overview</span><small>Today</small></div>
      <div className="snapshot-stats">
        <div><small>Occupied beds</small><strong>42</strong><em>of 48</em></div>
        <div><small>Rent collected</small><strong>₹2.4L</strong><em>this month</em></div>
        <div><small>Needs attention</small><strong>6</strong><em>items</em></div>
      </div>
      <div className="snapshot-content">
        <div className="snapshot-chart"><span>Monthly collections</span><div className="bars"><i /><i /><i /><i /><i /><i /></div></div>
        <div className="snapshot-list"><span>Today</span><p><i className="ok" />3 payments recorded</p><p><i className="warn" />2 rents due</p><p><i />1 room available</p></div>
      </div>
    </div>
  );
}

export default function Home() {
  const [featureId, setFeatureId] = useState(FEATURES[0].id);
  const feature = FEATURES.find((item) => item.id === featureId);

  return (
    <>
      <Seo
        title="Property Management Without Spreadsheets and Registers"
        description="Replace property spreadsheets, paper registers and manual rent follow-ups with Stayflow for rooms, tenants, billing, payments and operations."
        path="/"
        structuredData={{ "@context": "https://schema.org", "@type": "SoftwareApplication", name: "Stayflow", applicationCategory: "BusinessApplication", operatingSystem: "Web", description: "Property management software for PG, hostel, co-living and apartment operators." }}
      />
      <section className="hero hero-visual">
        <img className="hero-photo" src="/assets/images/stayflow-property-manager.jpg" alt="Property manager using a laptop at a modern co-living property" fetchPriority="high" />
        <div className="hero-shade" />
        <div className="wrap hero-copy">
          <div className="eyebrow light">Property operations, finally under control</div>
          <h1>Stop managing properties from <em>memory, notebooks and Excel.</em></h1>
          <p className="lead">Stayflow gives PG, hostel, co-living and apartment operators one reliable place for rooms, tenants, rent, payments and daily work.</p>
          <div className="cta-row">
            <Link className="btn primary" to="/demo">Book a free demo <span aria-hidden="true">→</span></Link>
            <Link className="btn glass" to="/features">Explore the platform</Link>
          </div>
          <div className="hero-proof"><span>✓ Multi-property</span><span>✓ Guided setup</span><span>✓ Tenant portal</span></div>
        </div>
      </section>

      <section className="trust-strip" aria-label="Stayflow coverage"><div className="wrap"><span>One operating system for</span><b>PGs</b><i /> <b>Hostels</b><i /> <b>Co-living</b><i /> <b>Apartments</b></div></section>

      <section className="band problem-story">
        <div className="wrap">
          <div className="section-intro split-intro"><div><div className="eyebrow">The real problem</div><h2 className="h2">Your property grew. Your way of working did not.</h2></div><p className="lead">What works for one building becomes risky across more rooms, residents and staff. Stayflow replaces scattered work with a process your team can follow.</p></div>
          <div className="pain-layout">
            <figure className="editorial-image"><img src="/assets/images/property-record-chaos.jpg" alt="Property operator working through paper ledgers, spreadsheets and receipts" loading="lazy" /><figcaption>When records are scattered, every simple answer takes longer.</figcaption></figure>
            <div className="pain-list">
              {PAINS.slice(0, 4).map((item) => <article key={item.title}><span>{item.icon}</span><div><h3>{item.title}</h3><p>{item.problem}</p><strong>{item.outcome}</strong></div></article>)}
            </div>
          </div>
          <div className="pain-extra">{PAINS.slice(4).map((item) => <article key={item.title}><span>{item.icon}</span><div><h3>{item.title}</h3><p>{item.problem} <strong>{item.outcome}</strong></p></div></article>)}</div>
        </div>
      </section>

      <section className="band dark-band">
        <div className="wrap outcome-grid">
          <div><div className="eyebrow light">A calmer operation</div><h2 className="h2">Start each day knowing what needs attention.</h2><p className="lead">Your team works from the same information, owners get a clear view and tenants receive a more professional experience.</p><Link className="text-link light" to="/about">Why we are building Stayflow →</Link></div>
          <div className="outcome-list">{OUTCOMES.map(([number,title,text]) => <article key={number}><span>{number}</span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div>
        </div>
      </section>

      <section className="band product-proof">
        <div className="wrap proof-grid">
          <div><div className="eyebrow">One source of truth</div><h2 className="h2">See the business, then act.</h2><p className="lead">Stayflow turns daily activity into a clear operating view: occupancy, collections, dues and tasks in one place.</p><ul className="check-list"><li>Portfolio and property-level views</li><li>Current occupancy and availability</li><li>Invoices, balances and receipts</li><li>Scheduled communication and task history</li></ul></div>
          <ProductSnapshot />
        </div>
      </section>

      <section className="band alt" id="features">
        <div className="wrap">
          <div className="section-intro"><div className="eyebrow">Connected platform</div><h2 className="h2">Every part of the rental journey, connected.</h2><p className="lead">Choose an area to see how Stayflow keeps your operational records together.</p></div>
          <div className="tabs" role="tablist" aria-label="Feature areas">{FEATURES.map((item) => <button key={item.id} role="tab" className="tab" aria-selected={item.id === featureId} onClick={() => setFeatureId(item.id)}>{item.tab}</button>)}</div>
          <div className="panel feature-panel" role="tabpanel"><div><span className="panel-number">0{FEATURES.findIndex((item) => item.id === featureId) + 1}</span><h3>{feature.title}</h3><p className="lead">{feature.lead}</p></div><ul className="points">{feature.points.map((point) => <li key={point}>{point}</li>)}</ul></div>
          <div className="center-cta"><Link className="btn ghost" to="/features">See every feature</Link></div>
        </div>
      </section>

      <section className="band final-cta"><div className="wrap"><div><div className="eyebrow light">Ready for a better way?</div><h2>Bring one property. Leave the spreadsheets behind.</h2><p>We will show you the workflow using your actual property type and help plan the move from your current records.</p></div><Link className="btn primary" to="/demo">Book your free demo →</Link></div></section>
    </>
  );
}
