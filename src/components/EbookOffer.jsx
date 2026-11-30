const A = import.meta.env.BASE_URL;

/* The workbook "offer" block: book cover beside the title, checklist and
   download button. Used on the standalone e-book landing pages and embedded
   inside the audience landing pages (SES, Government). Driven by one entry
   from src/data/ebooks.js. */
export default function EbookOffer({ book, showEyebrow = false }) {
  return (
    <section className="ebk-offer" data-reveal>
      <div className="ebk-offer-inner container">
        <figure className="ebk-cover">
          <img src={`${A}${book.cover}`} alt={book.coverAlt} />
        </figure>
        <div className="ebk-offer-text">
          {showEyebrow && book.eyebrow && <p className="ebk-offer-eyebrow">{book.eyebrow}</p>}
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
  );
}
