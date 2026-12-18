import Link from 'next/link';
import ProjectGallery from './components/ProjectGallery';
import InspectionForm from './components/InspectionForm';
import CtaBand from './components/CtaBand';
import { services, PHONE, PHONE_HREF, GOOGLE_URL, GOOGLE_RATING } from './components/site';
import ReviewCard from './components/ReviewCard';
import { reviews } from './components/reviews';

const steps = [
  ['Free Inspection', 'We walk your roof and document its condition, with photos you can see for yourself.'],
  ['Insurance Claim Help', 'Have storm or other damage? We work with you, assist with filing your insurance claim and handle your damages.'],
  ['Clear Plan & Estimate', 'You get a straightforward recommendation and estimate. No pressure, no surprises.'],
  ['Expert Installation', 'Our crew protects your property and installs with careful attention to every detail.'],
  ['Final Walkthrough', 'We clean up, review the finished work with you and make sure you’re completely satisfied.'],
];

const reasons = [
  ['Craftsmanship First', 'Precision installation and quality materials on every project, big or small.'],
  ['Straight Talk', 'Honest assessments and clear communication from inspection to final walkthrough.'],
  ['Respect for Your Home', 'We protect your property, keep a clean site and treat your home like our own.'],
  ['Credentialed & Accountable', 'RCAT credential documentation available for every homeowner to review.'],
];

export default function Home() {
  return (
    <main>
      <section className="hero">
        <video autoPlay muted loop playsInline poster="/projects/2.jpg">
          <source src="/roof-video.mp4" type="video/mp4" />
        </video>
        <div className="wrap hero-inner">
          <div className="hero-copy">
            <div className="hero-badges">
              <div className="hero-badge">★★★★★ {GOOGLE_RATING} Rated on Google</div>
              <div className="hero-badge owned">100% Women-Owned &amp; Family-Operated</div>
            </div>
            <h1>Roofing Done Right.<br /><span>Excellence Above Everything.</span></h1>
            <p>Roof replacement, repair and inspections from a team that treats every home like its own. Distinctive craftsmanship. Lasting protection.</p>
            <div className="hero-actions">
              <Link className="btn btn-gold btn-lg" href="/contact">Get a Free Inspection</Link>
              <a className="btn btn-outline-light btn-lg" href={PHONE_HREF}>Call {PHONE}</a>
            </div>
            <ul className="hero-checks">
              <li>Free roof inspections</li>
              <li>Clear, honest estimates</li>
              <li>24/7 emergency service</li>
            </ul>
          </div>
          <InspectionForm />
        </div>
      </section>

      <section className="trust-strip">
        <div className="wrap trust-grid">
          <a href={GOOGLE_URL} target="_blank" rel="noopener noreferrer" className="trust-item">
            <strong>{GOOGLE_RATING} ★</strong><span>Google Rating</span>
          </a>
          <a href={PHONE_HREF} className="trust-item"><strong>24/7</strong><span>Emergency Service</span></a>
          <Link href="/about#credentials" className="trust-item"><strong>RCAT</strong><span>Credentialed</span></Link>
          <Link href="/contact" className="trust-item"><strong>$0</strong><span>Roof Inspections</span></Link>
        </div>
      </section>

      <section className="section" id="services">
        <div className="wrap">
          <div className="section-head center">
            <div className="eyebrow">Our Services</div>
            <h2>Complete Roofing Solutions</h2>
            <p>From a single leak to a full replacement, Rellek brings the same standard of care to every roof.</p>
          </div>
          <div className="service-grid">
            {services.map((s) => (
              <Link href="/contact" className="service-card" key={s.slug}>
                <div className="service-img"><img src={`/projects/${s.image}`} alt={s.title} loading="lazy" /></div>
                <div className="service-body">
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                  <span className="more">Get a Free Quote →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section dark why">
        <div className="wrap why-grid">
          <div className="why-media">
            <img src="/projects/7.jpg" alt="Completed Rellek roof" loading="lazy" />
            <div className="why-stamp"><strong>{GOOGLE_RATING}</strong><span>★★★★★<br />Google Rating</span></div>
          </div>
          <div>
            <div className="eyebrow">Why Choose Rellek</div>
            <h2>The Rellek Standard</h2>
            <div className="owned-pill">100% Women-Owned &amp; Family-Operated</div>
            <p className="lead">Exceptional roofing starts with an uncompromising commitment to detail. Every project gets thoughtful planning and skilled workmanship.</p>
            <div className="reasons">
              {reasons.map(([t, d]) => (
                <div className="reason" key={t}>
                  <span className="check">✓</span>
                  <div><h4>{t}</h4><p>{d}</p></div>
                </div>
              ))}
            </div>
            <Link href="/about" className="btn btn-gold">About Our Company</Link>
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="wrap">
          <div className="section-head center">
            <div className="eyebrow">How It Works</div>
            <h2>A Simple, Stress-Free Process</h2>
          </div>
          <ol className="steps">
            {steps.map(([t, d], i) => (
              <li key={t}>
                <span className="step-num">{i + 1}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head split">
            <div>
              <div className="eyebrow">Recent Projects</div>
              <h2>See Our Work</h2>
            </div>
            <Link className="btn btn-outline" href="/projects">View Full Portfolio</Link>
          </div>
          <ProjectGallery limit={6} swipe />
          <p className="swipe-hint">Swipe to see more →</p>
        </div>
      </section>

      <section className="section reviews-band">
        <div className="wrap">
          <div className="reviews-grid">
            <div>
              <div className="eyebrow">Customer Reviews</div>
              <h2>Trusted by Homeowners</h2>
              <p>Our reputation is built one roof at a time. Here’s what customers say about working with Lorie and the Rellek crew.</p>
            </div>
            <a className="rating-card" href={GOOGLE_URL} target="_blank" rel="noopener noreferrer">
              <div className="g-label">Google Reviews</div>
              <div className="rating-score">{GOOGLE_RATING}</div>
              <div className="rating-stars">★★★★★</div>
              <span>Rated by our customers on Google</span>
            </a>
          </div>
          <div className="review-row">
            {reviews.slice(0, 3).map((r) => <ReviewCard key={r.name} review={r} showReply={false} />)}
          </div>
          <div className="hero-actions review-actions">
            <Link className="btn btn-gold" href="/projects#reviews">Read More Reviews</Link>
            <a className="btn btn-outline-light" href={GOOGLE_URL} target="_blank" rel="noopener noreferrer">See All on Google</a>
          </div>
        </div>
      </section>

      <CtaBand />
    </main>
  );
}
