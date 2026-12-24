import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { CONFIG } from "../config";

const EMPTY = { name: "", phone: "", email: "", business_type: "PG or hostel", size: "", city: "", note: "", website: "" };

export default function DemoForm() {
  const [params] = useSearchParams();
  const plan = (params.get("plan") || "").slice(0, 100);
  const [values, setValues] = useState(EMPTY);
  const [state, setState] = useState("idle");
  const [errors, setErrors] = useState({});

  const set = (key) => (event) => {
    setValues((current) => ({ ...current, [key]: event.target.value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  };

  const submit = async (event) => {
    event.preventDefault();
    setState("sending");
    setErrors({});
    try {
      const response = await fetch(`${CONFIG.apiUrl}/public/demo-requests`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...values, plan }),
      });
      if (response.status === 422) {
        const body = await response.json();
        setErrors(Object.fromEntries(Object.entries(body.errors || {}).map(([key, messages]) => [key, messages[0]])));
        setState("invalid");
        return;
      }
      if (!response.ok) throw new Error(String(response.status));
      setState("sent");
    } catch {
      setState("failed");
    }
  };

  if (state === "sent") {
    return (
      <div className="form form-done" role="status">
        <h2>We have your request</h2>
        <p>We will call {values.name} on {values.phone} to set up the demo.</p>
        <button className="btn ghost" type="button" onClick={() => { setValues(EMPTY); setState("idle"); }}>Send another request</button>
      </div>
    );
  }

  const field = (key, label, props = {}, full = false) => (
    <div className={`field${full ? " full" : ""}`}>
      <label htmlFor={`f-${key}`}>{label}</label>
      <input id={`f-${key}`} value={values[key]} onChange={set(key)} aria-invalid={Boolean(errors[key])} aria-describedby={errors[key] ? `e-${key}` : undefined} {...props} />
      {errors[key] && <span className="field-error" id={`e-${key}`}>{errors[key]}</span>}
    </div>
  );

  return (
    <form className="form" onSubmit={submit}>
      {plan && <p className="form-plan full">You chose the {plan} plan. You can change it on the call.</p>}
      {field("name", "Name", { required: true, maxLength: 100, autoComplete: "name" })}
      {field("phone", "Phone", { required: true, maxLength: 25, type: "tel", autoComplete: "tel" })}
      <div className="field">
        <label htmlFor="f-type">What do you manage?</label>
        <select id="f-type" value={values.business_type} onChange={set("business_type")}>
          <option>PG or hostel</option><option>Apartments</option><option>Co-living</option><option>Mixed portfolio</option>
        </select>
      </div>
      {field("size", "Beds or units", { inputMode: "numeric", maxLength: 40 })}
      {field("city", "City", { maxLength: 100, autoComplete: "address-level2" })}
      {field("email", "Email (optional)", { type: "email", maxLength: 255, autoComplete: "email" })}
      <div className="field full">
        <label htmlFor="f-note">Anything we should know? (optional)</label>
        <textarea id="f-note" maxLength={2000} value={values.note} onChange={set("note")} />
      </div>
      <div className="trap" aria-hidden="true"><label>Website<input tabIndex={-1} autoComplete="off" value={values.website} onChange={set("website")} /></label></div>
      <div className="full">
        <button className="btn primary" type="submit" disabled={state === "sending"}>{state === "sending" ? "Sending…" : "Book a free demo"}</button>
        {state === "invalid" && <p className="field-error" role="alert">Check the marked fields and send again.</p>}
        {state === "failed" && <p className="field-error" role="alert">The request was not sent. Try again, or email <a href={`mailto:${CONFIG.email}`}>{CONFIG.email}</a>.</p>}
      </div>
    </form>
  );
}
