import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { CONFIG } from "../config";

const rupees = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });

const amount = (count, one, many) =>
  count === null ? `Unlimited ${many}` : `${count === 1 ? count : `Up to ${count}`} ${count === 1 ? one : many}`;

function Price({ plan, yearly }) {
  if (plan.monthly_price === null) return <div className="plan-price">Contact us</div>;
  const showYearly = yearly && plan.yearly_price !== null;
  return (
    <div className="plan-price">
      {rupees.format(showYearly ? plan.yearly_price : plan.monthly_price)}
      <span> / {showYearly ? "year" : "month"}</span>
    </div>
  );
}

export default function Plans() {
  const [state, setState] = useState({ status: "loading", plans: [] });
  const [yearly, setYearly] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 12000);
    let active = true;
    setState({ status: "loading", plans: [] });
    fetch(`${CONFIG.apiUrl}/public/plans`, { headers: { Accept: "application/json" }, signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error(`Plans request failed: ${response.status}`);
        return response.json();
      })
      .then(({ data }) => {
        if (!Array.isArray(data)) throw new Error("Unexpected plans response");
        if (active) setState({ status: "ready", plans: data });
      })
      .catch(() => active && setState({ status: "error", plans: [] }))
      .finally(() => clearTimeout(timer));
    return () => {
      active = false;
      clearTimeout(timer);
      controller.abort();
    };
  }, [attempt]);

  if (state.status === "loading") return <p className="plans-note" role="status">Loading plans…</p>;

  if (state.status === "error" || state.plans.length === 0) {
    return (
      <div className="plans-note" role="status">
        <p>
          {state.status === "error" ? "We could not load the current plans." : "Plans are being updated."} Email{" "}
          <a href={`mailto:${CONFIG.email}`}>{CONFIG.email}</a> and we will send you the prices.
        </p>
        {state.status === "error" && (
          <button className="btn ghost" type="button" onClick={() => setAttempt((value) => value + 1)}>Try again</button>
        )}
      </div>
    );
  }

  const hasYearly = state.plans.some((plan) => plan.yearly_price !== null);

  return (
    <>
      {hasYearly && (
        <fieldset className="plan-cycle">
          <legend>Billing period</legend>
          <label><input type="radio" name="cycle" checked={!yearly} onChange={() => setYearly(false)} /><span>Monthly</span></label>
          <label><input type="radio" name="cycle" checked={yearly} onChange={() => setYearly(true)} /><span>Yearly</span></label>
        </fieldset>
      )}
      <div className="cards plan-grid">
        {state.plans.map((plan) => (
          <article key={plan.slug} className={`card plan${plan.is_featured ? " hl" : ""}`}>
            <div className="plan-head">
              <h2>{plan.name}</h2>
              {plan.is_featured && <span className="tag">Recommended</span>}
            </div>
            {plan.tagline && <p>{plan.tagline}</p>}
            <Price plan={plan} yearly={yearly} />
            <p className="plan-trial">{plan.trial_days > 0 ? `${plan.trial_days}-day free trial` : "Set up with our team"}</p>
            <Link className={`btn ${plan.is_featured ? "primary" : "ghost"}`} to={`/demo?plan=${encodeURIComponent(plan.name)}`}>
              {plan.monthly_price === null ? "Talk to us" : `Choose ${plan.name}`}
            </Link>
            <ul className="plan-limits">
              <li>{amount(plan.limits.properties, "property", "properties")}</li>
              <li>{amount(plan.limits.beds, "bed or unit", "beds or units")}</li>
              <li>{amount(plan.limits.staff, "staff account", "staff accounts")}</li>
            </ul>
            <ul>{plan.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
          </article>
        ))}
      </div>
    </>
  );
}
