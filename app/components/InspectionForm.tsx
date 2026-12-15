'use client';
import { FormEvent, useState } from 'react';
import { EMAIL, PHONE, PHONE_HREF } from './site';

// No backend yet: on submit this opens the visitor's email app with the request filled in.
export default function InspectionForm({ title = 'Schedule Your Free Inspection' }: { title?: string }) {
  const [sent, setSent] = useState(false);

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = ['Name', 'Phone', 'Email', 'Address', 'Service', 'Details']
      .map((k) => `${k}: ${f.get(k.toLowerCase()) || ''}`)
      .join('\n');
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Roof Inspection Request')}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <form className="quote-form" onSubmit={submit}>
      <h3>{title}</h3>
      <p className="form-sub">Tell us about your roof and we’ll reach out to set a time.</p>
      <div className="form-row">
        <input name="name" placeholder="Full name *" required />
        <input name="phone" type="tel" placeholder="Phone *" required />
      </div>
      <input name="email" type="email" placeholder="Email" />
      <input name="address" placeholder="Property address" />
      <select name="service" defaultValue="Roof Inspection">
        <option>Roof Inspection</option>
        <option>Roof Replacement</option>
        <option>Roof Repair</option>
        <option>Storm Damage</option>
        <option>Specialty Roofing</option>
        <option>Roof Maintenance</option>
      </select>
      <textarea name="details" rows={3} placeholder="Anything we should know?" />
      <button className="btn btn-gold btn-block" type="submit">Request My Free Inspection</button>
      <p className="form-note">
        {sent ? 'Your email app should open with your request. ' : 'Prefer to talk? '}
        <a href={PHONE_HREF}>Call {PHONE}</a>
      </p>
    </form>
  );
}
