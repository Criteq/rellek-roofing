import PageHero from '../components/PageHero';
import ProjectGallery from '../components/ProjectGallery';
import CtaBand from '../components/CtaBand';
import ReviewCard from '../components/ReviewCard';
import { reviews } from '../components/reviews';
import { GOOGLE_URL, GOOGLE_RATING } from '../components/site';

export const metadata = { title: 'Our Work & Reviews | Rellek Roofing' };

export default function Projects() {
  return (
    <main>
      <PageHero kicker="Our Work & Reviews" title="Proof in Every Detail" text="The roofs we’ve built and what homeowners say about working with Rellek Roofing & Construction." image="6.jpg" />

      <section className="section">
        <div className="wrap">
          <div className="section-head center">
            <div className="eyebrow">Featured Projects</div>
            <h2>Explore Our Work</h2>
          </div>
          <ProjectGallery />
        </div>
      </section>

      <section className="section alt" id="reviews">
        <div className="wrap">
          <div className="section-head center">
            <div className="eyebrow">Customer Reviews</div>
            <h2>Trust Earned. Work Remembered.</h2>
          </div>
          <div className="review-summary-bar">
            <div className="review-summary-score">
              <strong>{GOOGLE_RATING}</strong>
              <div>
                <div className="rating-stars" aria-label={`${GOOGLE_RATING} out of 5 stars`}>★★★★★</div>
                <span>Rated on Google</span>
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

      <CtaBand title="Your Project Could Be Next" />
    </main>
  );
}
