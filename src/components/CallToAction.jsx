import { Link } from "react-router-dom";

export default function CallToAction({ title, children }) {
  return (
    <section className="closing">
      <div className="wrap">
        <div><h2>{title}</h2><p>{children}</p></div>
        <Link className="btn primary" to="/demo">Book a free demo</Link>
      </div>
    </section>
  );
}
