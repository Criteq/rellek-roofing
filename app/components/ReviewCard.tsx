import { Review } from './reviews';
import { GOOGLE_URL } from './site';

export default function ReviewCard({ review, showReply = true }: { review: Review; showReply?: boolean }) {
  return (
    <article className="review-card">
      <header>
        <span className="review-avatar" aria-hidden="true">{review.name.charAt(0)}</span>
        <div>
          <strong>{review.name}</strong>
          <small>Google review</small>
        </div>
        <span className="review-g" aria-hidden="true">G</span>
      </header>
      <blockquote>
        “{review.text}{review.truncated ? '…' : ''}”
      </blockquote>
      {review.truncated && (
        <a className="review-more" href={GOOGLE_URL} target="_blank" rel="noopener noreferrer">Read full review on Google ↗</a>
      )}
      {showReply && review.reply && (
        <div className="review-reply">
          <small>Response from Rellek</small>
          <p>{review.reply}</p>
        </div>
      )}
    </article>
  );
}
