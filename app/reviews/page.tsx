import PageHero from '../components/PageHero';
import CtaBand from '../components/CtaBand';
import { GOOGLE_URL } from '../components/site';

export const metadata = { title: 'Customer Reviews | Rellek Roofing' };

export default function Reviews() {
  return (
    <main>
      <PageHero kicker="Customer Reviews" title="Trust Earned. Work Remembered." text="See what customers are saying about their experience with Rellek Roofing & Construction." image="4.jpg" />
      <section className="section">
        <div className="wrap reviews-page">
          <div className="section-head center">
            <div className="eyebrow">Google Customer Feedback</div>
            <h2>Our Reputation Matters</h2>
          </div>
          <div className="rating-card light">
            <div className="g-label">Google Reviews</div>
            <div className="rating-score">5.0</div>
            <div className="rating-stars" aria-label="Five out of five stars">★★★★★</div>
            <span>Based on 29 Google reviews at the time of our latest lookup. Ratings and review counts may change.</span>
            <a className="btn btn-gold" href={GOOGLE_URL} target="_blank" rel="noopener noreferrer">Read Reviews on Google</a>
          </div>
          <p className="center-note">For the full, original customer comments and the most up-to-date rating, visit our Google business profile.</p>
        </div>
      </section>
      <CtaBand title="Experience Rellek for Yourself" />
    </main>
  );
}
