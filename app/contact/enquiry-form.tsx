"use client";

import { useState, type FormEvent } from "react";

export default function EnquiryForm() {
  const [draft, setDraft] = useState("");
  function compose(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    const name = [values.get("firstName"), values.get("lastName")].join(" ");
    const subject = `${values.get("service")} enquiry from ${name}`;
    const body = [
      `Hi Jatin,`,
      String(values.get("message")),
      [name, values.get("company"), values.get("email")]
        .filter(Boolean)
        .join("\n"),
    ].join("\n\n");
    const mailto = `mailto:jatinabvgiet20@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setDraft(mailto);
    window.location.href = mailto;
  }
  return (
    <form className="ip-form" onSubmit={compose} onChange={() => setDraft("")}>
      <p className="ip-form-note">Fields marked * are required.</p>
      <div className="ip-form-row">
        {[
          ["First name", "firstName", "given-name"],
          ["Last name", "lastName", "family-name"],
        ].map(([text, name, complete]) => (
          <label key={name}>
            {text} *<input name={name} autoComplete={complete} required />
          </label>
        ))}
      </div>
      <label>
        Company / project name
        <input name="company" autoComplete="organization" />
      </label>
      <label>
        Email *<input name="email" type="email" autoComplete="email" required />
      </label>
      <label>
        Area of interest *
        <select name="service" defaultValue="" required>
          <option value="" disabled>
            Select an area of interest
          </option>
          {[
            "Full-stack web development",
            "Mobile app development",
            "AI integration",
            "Engineering role",
            "Other",
          ].map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </label>
      <label>
        Your message *<textarea name="message" rows={6} required />
      </label>
      <p className="ip-form-note">
        Continue in your email app to send your enquiry to Jatin.
      </p>
      <button className="button button-blue" type="submit">
        Create email draft
      </button>
      {draft && (
        <p role="status" className="ip-form-note">
          Send the draft in your mail app.{" "}
          <a className="ip-inline-link" href={draft}>
            Open draft again
          </a>
        </p>
      )}
    </form>
  );
}
