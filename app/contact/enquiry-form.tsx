"use client";

import { useState, type FormEvent } from "react";

const inbox = "jatinabvgiet20@gmail.com";

function emailDraft(values: FormData) {
  const name = [values.get("firstName"), values.get("lastName")].join(" ");
  const subject = `${values.get("service")} enquiry from ${name}`;
  const body = [
    "Hi Jatin,",
    String(values.get("message")),
    [name, values.get("company"), values.get("email")].filter(Boolean).join("\n"),
  ].join("\n\n");
  return `mailto:${inbox}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export default function EnquiryForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const [fallback, setFallback] = useState("");
  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    setStatus("sending");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(values)),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus("sent");
    } catch {
      setFallback(emailDraft(values));
      setStatus("failed");
    }
  }
  return (
    <form className="ip-form" onSubmit={send} onChange={() => status !== "sending" && setStatus("idle")}>
      <label className="ip-form-trap" aria-hidden="true">
        Website
        <input name="website" tabIndex={-1} autoComplete="off" />
      </label>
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
      <button className="button button-blue" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send enquiry"}
      </button>
      <p role="status" aria-live="polite" className="ip-form-note">
        {status === "sent" && "Thanks! Your enquiry has been sent. Jatin will get back to you soon."}
        {status === "failed" && (
          <>
            Sorry, your enquiry couldn’t be sent right now.{" "}
            <a className="ip-inline-link" href={fallback}>
              Email it to Jatin instead
            </a>
          </>
        )}
      </p>
    </form>
  );
}
