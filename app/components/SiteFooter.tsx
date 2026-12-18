import Link from 'next/link';
import { PHONE, PHONE_HREF, EMAIL, services, GOOGLE_RATING } from './site';

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <Link href="/" className="brand">
            <img src="/rellek-logo.png" alt="Rellek crest" />
            <span><b>RELLEK</b><small>Roofing &amp; Construction</small></span>
          </Link>
          <p className="footer-owned">100% Women-Owned &amp; Family-Operated</p>
          <p>Excellence above everything. Quality roofing, careful installation and straightforward communication.</p>
          <div className="footer-rating">★★★★★ <b>{GOOGLE_RATING}</b> on Google</div>
        </div>
        <div>
          <h4>Services</h4>
          {services.map((s) => <Link key={s.slug} href="/#services">{s.title}</Link>)}
        </div>
        <div>
          <h4>Company</h4>
          <Link href="/about">About Us</Link>
          <Link href="/about#credentials">Credentials</Link>
          <Link href="/projects">Our Work</Link>
          <Link href="/projects#reviews">Reviews</Link>
          <Link href="/contact">Contact</Link>
        </div>
        <div>
          <h4>Contact</h4>
          <a href={PHONE_HREF} className="footer-phone">{PHONE}</a>
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <span>Mon–Fri: 9 AM–5 PM</span>
          <span>Sat: 10 AM–2 PM · Sun: Closed</span>
          <span className="footer-emergency">24/7 emergency assistance available</span>
          <Link href="/contact" className="btn btn-gold">Request an Inspection</Link>
        </div>
      </div>
      <div className="wrap copyright">© 2026 Rellek Roofing &amp; Construction. All rights reserved.</div>
    </footer>
  );
}
