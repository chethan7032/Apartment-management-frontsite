import CallToAction from "../components/CallToAction";
import Seo from "../components/Seo";

const ITEMS = [
  ["Bills and receipts", "What they owe, what they paid, and a receipt for each payment."],
  ["Online payment", "Pay an invoice when you have connected Razorpay or Stripe."],
  ["Documents", "Upload an ID or agreement and see it later. Other tenants cannot."],
  ["Notices", "Water cuts, holidays and house rules, without a chat group."],
  ["Requests", "Report a repair or a complaint and see what happened to it."],
];

export default function ResidentPortal() {
  return (
    <>
      <Seo title="Resident Portal" description="Tenants see bills, receipts, documents, notices and requests in their phone's browser. No app to install." path="/resident-portal" />
      <section className="band">
        <div className="wrap portal-grid">
          <div>
            <h1>Your tenants can check it themselves</h1>
            <p className="lead">Every tenant gets a private page that opens in their phone's browser. There is no app to install.</p>
            <dl className="portal-list">{ITEMS.map(([title, text]) => <div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}</dl>
            <p className="languages">Available in <span lang="en">English</span>, <span lang="hi">हिन्दी</span>, <span lang="te">తెలుగు</span> and <span lang="kn">ಕನ್ನಡ</span>.</p>
          </div>
          <div className="phone" role="img" aria-label="Sample resident portal showing ₹7,000 rent due on 5 December, with links to invoices, receipts, documents and requests">
            <div className="phone-hi">Hello, Ravi<small>Room 204, bed 2</small></div>
            <div className="phone-due"><small>Rent due on 5 December</small><strong>₹7,000</strong><span>Pay now</span></div>
            <div className="phone-rows"><div>Invoices <b>1 open</b></div><div>Receipts <b>12</b></div><div>Documents <b>2</b></div><div>Requests <b>1 in progress</b></div></div>
          </div>
        </div>
      </section>
      <CallToAction title="See the tenant's side in the demo">We will open the owner's screen and the tenant's page side by side.</CallToAction>
    </>
  );
}
