import { Link } from 'react-router-dom';
import Layout from '../components/Layout.jsx';

const A = import.meta.env.BASE_URL;

/* Free-workbook landing page: navy hero with a government-building backdrop,
   a book cover beside the download offer, then a consultation prompt. Driven
   by one entry from src/data/ebooks.js. */
export default function EbookLanding({ book }) {
  return (
    <Layout title={book.title}>
      <section className="ebk-hero">
        <div
          className="ebk-hero-art"
          style={{ backgroundImage: `url(${A}${book.heroImage})` }}
          aria-hidden="true"
        />
        <div className="ebk-hero-inner container">
          {book.eyebrow && <p className="ebk-eyebrow">{book.eyebrow}</p>}
          <h1>{book.title}</h1>
          <p className="ebk-sub">{book.subtitle}</p>
          {book.lead && <p className="ebk-lead">{book.lead}</p>}
        </div>
      </section>

      <section className="ebk-offer">
        <div className="ebk-offer-inner container">
          <figure className="ebk-cover">
            <img src={`${A}${book.cover}`} alt={book.coverAlt} />
          </figure>
          <div className="ebk-offer-text">
            <h2>{book.offerTitle}</h2>
            {book.offerText && <p className="ebk-offer-copy">{book.offerText}</p>}
            {book.checks && (
              <ul className="ebk-checks">
                {book.checks.map((c) => (
                  <li key={c}>
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6L9 17l-5-5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    {c}
                  </li>
                ))}
              </ul>
            )}
            <a className="btn btn-orange ebk-download" href={`${A}${book.downloadFile}`} download>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m0 0l-4-4m4 4l4-4M4 21h16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
              {book.downloadLabel}
            </a>
            {book.note && <p className="ebk-note">{book.note}</p>}
          </div>
        </div>
      </section>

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
    </Layout>
  );
}
