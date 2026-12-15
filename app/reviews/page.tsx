import PageHero from '../components/PageHero';
import CtaBand from '../components/CtaBand';
import ReviewCard from '../components/ReviewCard';
import { reviews } from '../components/reviews';
import { GOOGLE_URL, GOOGLE_RATING, GOOGLE_REVIEW_COUNT } from '../components/site';

export const metadata = { title: 'Customer Reviews | Rellek Roofing' };

export default function Reviews() {
  return (
    <main>
      <PageHero kicker="Customer Reviews" title="Trust Earned. Work Remembered." text="See what customers are saying about their experience with Rellek Roofing & Construction." image="4.jpg" />
      <section className="section alt">
        <div className="wrap">
          <div className="review-summary-bar">
            <div className="review-summary-score">
              <strong>{GOOGLE_RATING}</strong>
              <div>
                <div className="rating-stars" aria-label={`${GOOGLE_RATING} out of 5 stars`}>★★★★★</div>
                <span>{GOOGLE_REVIEW_COUNT} reviews on Google</span>
              </div>
            </div>
            <a className="btn btn-gold" href={GOOGLE_URL} target="_blank" rel="noopener noreferrer">See All Reviews on Google</a>
          </div>
          <div className="review-wall">
            {reviews.map((r) => <ReviewCard key={r.name} review={r} />)}
          </div>
          <p className="center-note">Reviews shown as posted on our Google Business Profile. Visit Google for every review and the latest rating.</p>
        </div>
      </section>
      <CtaBand title="Experience Rellek for Yourself" />
    </main>
  );
}
