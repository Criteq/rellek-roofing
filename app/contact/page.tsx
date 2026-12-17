import PageHero from '../components/PageHero';
import InspectionForm from '../components/InspectionForm';
import { PHONE, PHONE_HREF, EMAIL } from '../components/site';

export const metadata = { title: 'Contact Rellek Roofing | Request an Inspection' };

export default function Contact() {
  return (
    <main>
      <PageHero kicker="Contact Rellek" title="Let’s Talk About Your Roof" text="Whether you need an inspection, repair or replacement, our team is ready to hear about your project." image="1.jpg" />
      <section className="section">
        <div className="wrap contact-grid">
          <div>
            <div className="eyebrow">Reach Out</div>
            <h2>Start with a Conversation</h2>
            <p className="lead">Call during office hours, any time for emergencies, or send a request and we’ll get back to you.</p>
            <div className="contact-cards">
              <a className="contact-card" href={PHONE_HREF}><small>Phone</small><strong>{PHONE}</strong></a>
              <a className="contact-card" href={`mailto:${EMAIL}`}><small>General Email</small><strong>{EMAIL}</strong></a>
              <a className="contact-card" href="mailto:lorie@rellekroofing.com"><small>Additional Email</small><strong>lorie@rellekroofing.com</strong></a>
              <div className="contact-card"><small>Office Hours</small><strong>Mon–Fri: 9 AM–5 PM</strong><span>Saturday: 10 AM–2 PM</span><span>Sunday: Closed</span></div>
              <a className="contact-card emergency-card" href={PHONE_HREF}><small>Emergency Service</small><strong>Available 24/7</strong><span>Storm damage or an active leak? Call {PHONE} any time, day or night.</span></a>
            </div>
          </div>
          <InspectionForm title="Request a Free Inspection" />
        </div>
      </section>
    </main>
  );
}
