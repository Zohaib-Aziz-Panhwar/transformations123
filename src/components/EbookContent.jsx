import { Link } from 'react-router-dom';
import EbookOffer from './EbookOffer.jsx';

const A = import.meta.env.BASE_URL;

/* The full free-workbook page body: navy hero with a government-building
   backdrop, the book cover beside the download offer, then a consultation
   prompt. Used on the standalone e-book landing pages and embedded inside
   the audience landing pages (SES, Government). Driven by one entry from
   src/data/ebooks.js. */
export default function EbookContent({ book, embedded = false }) {
  // Standalone page owns the <h1>; embedded on a landing page (which already
  // has an <h1>) the title drops to <h2> to keep one h1 per page.
  const Title = embedded ? 'h2' : 'h1';
  return (
    <div className="ebk">
      <section className="ebk-hero">
        <div
          className="ebk-hero-art"
          style={{ backgroundImage: `url(${A}${book.heroImage})` }}
          aria-hidden="true"
        />
        <div className="ebk-hero-inner container">
          {book.eyebrow && <p className="ebk-eyebrow">{book.eyebrow}</p>}
          <Title className="ebk-title">{book.title}</Title>
          <p className="ebk-sub">{book.subtitle}</p>
          {book.lead && <p className="ebk-lead">{book.lead}</p>}
        </div>
      </section>

      <EbookOffer book={book} />

      <section className="ebk-help">
        <div className="ebk-help-inner container">
          <div className="ebk-help-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3" fill="none" stroke="currentColor" strokeWidth="1.6" /><circle cx="17" cy="9" r="2.3" fill="none" stroke="currentColor" strokeWidth="1.6" /><path d="M3.5 19c0-3 2.5-5 5.5-5s5.5 2 5.5 5M15 19c0-2.2 1.4-4 3.5-4s2.9 1.4 3 3" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
          </div>
          <div className="ebk-help-text">
            <h2>{book.helpTitle}</h2>
            <p>{book.helpText}</p>
            <Link className="btn btn-orange" to={book.helpLink}>{book.helpBtnLabel}</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
