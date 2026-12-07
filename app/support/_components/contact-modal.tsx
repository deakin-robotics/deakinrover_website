"use client";

import { type FormEvent, type ReactNode, useRef, useState } from "react";

const tiers = ["Affiliate Partner (non-financial)", "Supporting Partner ($5,000–$10,000)", "Sustaining Partner ($25,000)", "Tailored or hybrid partnership"];
const budgets = ["Non-financial contribution", "Under $5,000", "$5,000–$10,000", "$10,000–$25,000", "$25,000+", "Prefer to discuss"];

export function ContactModalTrigger({ children, className }: { children: ReactNode; className: string }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());
    try {
      const response = await fetch("https://formsubmit.co/ajax/deakincompetitiverobotics@gmail.com", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json();
      if (!response.ok || result.success === false) throw new Error("Submission failed");
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return <>
    <button className={className} type="button" onClick={() => { setStatus("idle"); dialogRef.current?.showModal(); }}>{children}</button>
    <dialog className="contact-dialog" ref={dialogRef} aria-labelledby="contact-dialog-title" onClick={(event) => { if (event.target === dialogRef.current) dialogRef.current?.close(); }}>
      <div className="contact-dialog-panel">
        <button className="contact-dialog-close" type="button" aria-label="Close contact form" onClick={() => dialogRef.current?.close()}>×</button>
        {status === "success" ? <div className="contact-form-result" role="status"><p className="eyebrow">Inquiry sent</p><h2 id="contact-dialog-title">Thank you.</h2><p>We’ve received your partnership inquiry and will be in touch.</p></div> : <>
          <p className="eyebrow">Partnerships / Deakin Rover</p>
          <h2 id="contact-dialog-title">Let’s connect.</h2>
          <p className="contact-dialog-intro">Tell us a little about your organisation and how you’d like to work with the team.</p>
          <form className="contact-form" onSubmit={handleSubmit}>
            <input type="hidden" name="_subject" value="New Deakin Rover partnership inquiry" />
            <label>Company / organisation <span>*</span><input autoComplete="organization" name="companyName" required /></label>
            <label>Contact person <span>*</span><input autoComplete="name" name="contactName" required /></label>
            <div className="contact-form-row">
              <label>Email address <span>*</span><input autoComplete="email" name="email" type="email" required /></label>
              <label>Phone number<input autoComplete="tel" name="phone" type="tel" /></label>
            </div>
            <div className="contact-form-row">
              <label>Partnership level<select name="sponsorshipTier" defaultValue=""><option value="">Select a level</option>{tiers.map((tier) => <option key={tier}>{tier}</option>)}</select></label>
              <label>Budget range<select name="budgetRange" defaultValue=""><option value="">Select a range</option>{budgets.map((budget) => <option key={budget}>{budget}</option>)}</select></label>
            </div>
            <label>How would you like to work with us?<textarea name="message" rows={4} placeholder="Share your ideas, questions or areas of interest." /></label>
            {status === "error" && <p className="contact-form-error" role="alert">We couldn’t send your inquiry. Please try again or email deakincompetitiverobotics@gmail.com.</p>}
            <button className="button button--light contact-form-submit" type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Send partnership inquiry"}<span aria-hidden="true">↗</span></button>
          </form>
        </>}
      </div>
    </dialog>
  </>;
}
