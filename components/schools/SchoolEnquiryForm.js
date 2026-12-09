"use client";
import { useRef, useState } from "react";
import Turnstile from "@/components/Turnstile";
import { turnstileSiteKey } from "@/lib/turnstile";
import Icon from "./Icon";
import { needs, studentRanges } from "@/lib/schools/content";

const field = "w-full rounded-lg border border-slate-400 bg-white p-3 text-base";
const label = "mb-1.5 block text-sm font-semibold";

export default function SchoolEnquiryForm() {
  const [status, setStatus] = useState("idle"); // idle | sending | sent
  const [error, setError] = useState("");
  const [sentTo, setSentTo] = useState("");
  const [token, setToken] = useState("");
  const check = useRef(null);

  async function onSubmit(e) {
    e.preventDefault();
    setError("");
    const form = e.currentTarget;
    if (!form.reportValidity()) return;
    const fd = new FormData(form);
    const data = { ...Object.fromEntries(fd), needs: fd.getAll("needs") };
    if (!data.needs.length) { setError("Please tick at least one thing you need."); return; }
    if (turnstileSiteKey && !token) { setError("Please complete the quick check above the button."); return; }
    data.turnstile = token;
    setStatus("sending");
    try {
      const res = await fetch("/api/schools/enquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const out = await res.json().catch(() => ({}));
      if (!res.ok) { setError(out.error || "Something went wrong. Please try again."); setStatus("idle"); check.current?.reset(); return; }
      setSentTo(data.contact);
      setStatus("sent");
    } catch {
      setError("Network problem. Please try again, or message us on WhatsApp."); setStatus("idle"); check.current?.reset();
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="flex flex-col items-start gap-3 rounded-2xl bg-white p-6 text-ink md:p-8">
        <span className="grid h-12 w-12 place-items-center rounded-full bg-emerald-100 text-emerald-800"><Icon name="check" /></span>
        <h3 className="text-2xl font-bold">Thank you, {sentTo}!</h3>
        <p className="leading-relaxed text-muted">We got your request. We will call you within one working day to fix a time for your free demo.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-4 rounded-2xl bg-white p-6 text-ink md:p-8" aria-label="Book a free demo">
      <input type="text" name="hp_x7" tabIndex={-1} autoComplete="new-password" aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 opacity-0" />
      <div className="grid gap-4 sm:grid-cols-2">
        <div><label htmlFor="se-school" className={label}>School name</label><input id="se-school" name="school" required minLength={2} maxLength={150} autoComplete="organization" className={field} /></div>
        <div><label htmlFor="se-town" className={label}>Town or city</label><input id="se-town" name="town" required minLength={2} maxLength={80} autoComplete="address-level2" className={field} /></div>
        <div><label htmlFor="se-contact" className={label}>Contact person</label><input id="se-contact" name="contact" required minLength={2} maxLength={100} autoComplete="name" className={field} /></div>
        <div><label htmlFor="se-phone" className={label}>Mobile number</label><input id="se-phone" name="phone" type="tel" required inputMode="tel" pattern="[0-9+\-\s]{10,16}" title="Enter a 10-digit mobile number" autoComplete="tel" className={field} /></div>
      </div>
      <div className="sm:max-w-xs"><label htmlFor="se-students" className={label}>Number of students</label>
        <select id="se-students" name="students" required defaultValue="" className={field}>
          <option value="" disabled>Choose</option>
          {studentRanges.map((r) => <option key={r}>{r}</option>)}
        </select>
      </div>
      <fieldset>
        <legend className={label}>What do you need?</legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {needs.map((n) => (
            <label key={n} className="flex min-h-[44px] cursor-pointer items-center gap-3 rounded-lg border border-slate-300 px-3 has-[:checked]:border-brand has-[:checked]:bg-blue-50">
              <input type="checkbox" name="needs" value={n} className="h-5 w-5 accent-brand" />
              <span className="text-[15px]">{n}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <div><label htmlFor="se-msg" className={label}>Anything else? (optional)</label><textarea id="se-msg" name="message" rows={3} maxLength={1000} className={field} /></div>
      <Turnstile ref={check} onToken={setToken} />
      {error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm font-medium text-red-800">{error}</p>}
      <button type="submit" disabled={status === "sending"} className="inline-flex min-h-[48px] w-full items-center justify-center rounded-lg bg-brand px-6 py-3 font-semibold text-white transition hover:bg-brand-dark disabled:opacity-60 sm:w-fit">
        {status === "sending" ? "Sending..." : "Book my free demo"}
      </button>
      <p className="text-sm text-muted">We use these details only to contact you about the demo. See our <a href="/privacy" className="font-medium text-ink underline underline-offset-2">privacy notice</a>.</p>
    </form>
  );
}
