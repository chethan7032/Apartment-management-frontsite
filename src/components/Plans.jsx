import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { CONFIG } from "../config";

const rupees = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });

const amount = (count, one, many) =>
  count === null ? `Unlimited ${many}` : `${count === 1 ? count : `Up to ${count}`} ${count === 1 ? one : many}`;

function Price({ plan, yearly, beds }) {
  if (plan.monthly_price === null) return <div className="plan-price">Contact us</div>;
  const showYearly = yearly && plan.yearly_price !== null;
  const price = showYearly ? plan.yearly_price : plan.monthly_price;
  const period = showYearly ? "year" : "month";
  if (!plan.per_bed) {
    return <div className="plan-price">{rupees.format(price)}<span> / {period}</span></div>;
  }
  return (
    <>
      <div className="plan-price">{rupees.format(price)}<span> per bed a {period}</span></div>
      {beds > 0 && <p className="plan-total">{rupees.format(price * beds)} a {period} for {beds} {beds === 1 ? "bed" : "beds"}</p>}
    </>
  );
}

export default function Plans() {
  const [state, setState] = useState({ status: "loading", plans: [] });
  const [yearly, setYearly] = useState(false);
  const [beds, setBeds] = useState("50");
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

  const bedCount = Math.min(100000, parseInt(beds, 10) || 0);
  const perBed = state.plans.some((plan) => plan.per_bed);
  const hasYearly = state.plans.some((plan) => plan.yearly_price !== null);

  return (
    <>
      <div className="plan-options">
        {perBed && (
          <label className="plan-beds">
            Your beds or units
            <input type="number" min="1" max="100000" inputMode="numeric" value={beds} onChange={(event) => setBeds(event.target.value)} />
          </label>
        )}
        {hasYearly && (
          <fieldset className="plan-cycle">
            <legend>Billing period</legend>
            <label><input type="radio" name="cycle" checked={!yearly} onChange={() => setYearly(false)} /><span>Monthly</span></label>
            <label><input type="radio" name="cycle" checked={yearly} onChange={() => setYearly(true)} /><span>Yearly</span></label>
          </fieldset>
        )}
      </div>
      <div className="plan-grid">
        {state.plans.map((plan, index) => {
          // A plan that has everything of the one before it lists only what is new.
          const before = state.plans[index - 1];
          const builds = before && before.features.every((feature) => plan.features.includes(feature));
          return (
          <article key={plan.slug} className={`plan${plan.is_featured ? " hl" : ""}`}>
            <div className="plan-head">
              <h2>{plan.name}</h2>
              {plan.is_featured && <span className="plan-tag">Recommended</span>}
            </div>
            {plan.tagline && <p>{plan.tagline}</p>}
            <Price plan={plan} yearly={yearly} beds={bedCount} />
            <p className="plan-trial">{plan.trial_days > 0 ? `${plan.trial_days}-day free trial` : "Set up with our team"}</p>
            <Link className={`btn ${plan.is_featured ? "primary" : "ghost"}`} to={`/demo?plan=${encodeURIComponent(plan.name)}`}>
              {plan.monthly_price === null ? "Talk to us" : `Choose ${plan.name}`}
            </Link>
            <ul className="plan-limits">
              <li>{amount(plan.limits.properties, "property", "properties")}</li>
              {!plan.per_bed && <li>{amount(plan.limits.beds, "bed or unit", "beds or units")}</li>}
              <li>{amount(plan.limits.staff, "staff account", "staff accounts")}</li>
            </ul>
            {builds && <p className="plan-builds">Everything in {before.name}, and:</p>}
            <ul>{plan.features.filter((feature) => !builds || !before.features.includes(feature)).map((feature) => <li key={feature}>{feature}</li>)}</ul>
          </article>
          );
        })}
      </div>
    </>
  );
}
