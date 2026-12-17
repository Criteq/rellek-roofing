'use client';
import { FormEvent, useState } from 'react';
import { EMAIL, PHONE, PHONE_HREF } from './site';

const SUBJECT = 'Roof Inspection Request';

// No backend yet, so the visitor sends the request from their own email.
// Phones: opens the mail app with the request filled in.
// Computers: many have no mail app set up, so offer Gmail, Outlook,
// the computer's mail app, or copying the request to paste anywhere.
export default function InspectionForm({ title = 'Schedule Your Free Inspection' }: { title?: string }) {
  const [request, setRequest] = useState<string | null>(null);
  const [mobileSent, setMobileSent] = useState(false);
  const [copied, setCopied] = useState(false);

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = ['Name', 'Phone', 'Email', 'Address', 'Service', 'Details']
      .map((k) => `${k}: ${f.get(k.toLowerCase()) || ''}`)
      .join('\n');
    const isPhone = window.matchMedia('(pointer: coarse)').matches && window.innerWidth < 1024;
    if (isPhone) {
      window.location.href = mailto(body);
      setMobileSent(true);
    } else {
      setRequest(body);
      setCopied(false);
    }
  }

  async function copy() {
    if (!request) return;
    try {
      await navigator.clipboard.writeText(`To: ${EMAIL}\nSubject: ${SUBJECT}\n\n${request}`);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  if (request) {
    const s = encodeURIComponent(SUBJECT);
    const b = encodeURIComponent(request);
    return (
      <div className="quote-form send-panel">
        <h3>Almost done — send your request</h3>
        <p className="form-sub">Choose how you’d like to email it to us. Everything is already filled in; just press <b>Send</b>.</p>
        <a className="send-option" href={`https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}&su=${s}&body=${b}`} target="_blank" rel="noopener noreferrer">
          <span className="send-icon gmail">G</span>
          <span><strong>Send with Gmail</strong><small>Opens Gmail in a new tab</small></span>
        </a>
        <a className="send-option" href={`https://outlook.live.com/mail/0/deeplink/compose?to=${EMAIL}&subject=${s}&body=${b}`} target="_blank" rel="noopener noreferrer">
          <span className="send-icon outlook">O</span>
          <span><strong>Send with Outlook</strong><small>Outlook.com, Hotmail or Live</small></span>
        </a>
        <a className="send-option" href={mailto(request)}>
          <span className="send-icon">✉</span>
          <span><strong>Use my computer’s email app</strong><small>Apple Mail, Outlook desktop, etc.</small></span>
        </a>
        <button type="button" className="send-option" onClick={copy}>
          <span className="send-icon">⧉</span>
          <span>
            <strong>{copied ? 'Copied!' : 'Copy my request'}</strong>
            <small>{copied ? `Paste it into an email to ${EMAIL}` : `Paste it into any email to ${EMAIL}`}</small>
          </span>
        </button>
        <p className="form-note">
          Rather talk? <a href={PHONE_HREF}>Call {PHONE}</a> · <button type="button" className="link-btn" onClick={() => setRequest(null)}>Edit my request</button>
        </p>
      </div>
    );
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
        {mobileSent ? 'Your email app should open with your request — just press Send. ' : 'Prefer to talk? '}
        <a href={PHONE_HREF}>Call {PHONE}</a>
      </p>
    </form>
  );
}

function mailto(body: string) {
  return `mailto:${EMAIL}?subject=${encodeURIComponent(SUBJECT)}&body=${encodeURIComponent(body)}`;
}
