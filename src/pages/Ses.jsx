import { Link } from 'react-router-dom';
import LandingShell, { Lines } from '../components/LandingShell.jsx';
import EbookOffer from '../components/EbookOffer.jsx';
import LandingVideo from '../components/LandingVideo.jsx';
import { ebooks } from '../data/ebooks.js';
import { OPM_PDF, resourcePaths, APPLY_PATH } from '../data/content.js';
const A = import.meta.env.BASE_URL;

export default function Ses() {
  const hero = (
    <>
      <h1 className="lp-h1">THE SES<br />RULES HAVE<br /><span className="o">CHANGED.</span></h1>
      <p className="lp-sub">Is Your Strategy Ready?</p>
      <span className="lp-rule" aria-hidden="true"></span>
    </>
  );

  const actions = (
    <>
    <div className="lp-btn-row">
      <a className="lp-btn-blue" href={OPM_PDF} target="_blank" rel="noopener noreferrer"><Lines items={['CURRENT OPM', 'SES GUIDANCE']} /></a>
      <Link className="lp-btn-blue" to={resourcePaths.sesSamples}><Lines items={['SES RESUME', 'AND ECQ SAMPLES']} /></Link>
      <Link className="lp-btn-blue" to="/ses-strategy"><Lines items={['EXPLORE SES', 'STRATEGY ARTICLES']} /></Link>
      <Link className="lp-btn-blue" to={resourcePaths.sesWorkbook}><Lines items={['FREE SES', 'CANDIDACY WORKBOOK']} /></Link>
    </div>
    <Link className="lp-btn-package" to="/ses-package">
      VIEW COMPLETE SES APPLICATION PACKAGE
      <svg viewBox="0 0 40 16" aria-hidden="true"><path d="M0 8h34M27 1l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
    </Link>
    </>
  );

  const body = (
    <>
      <section className="lp-container">
        <div className="lp-divider" aria-hidden="true"></div>
        <h2 className="lp-big" data-reveal>TWO PAGES.<br /><span className="o">FIVE NEW ECQs.</span><br />ONE EXECUTIVE STORY.</h2>
      </section>

      <div className="lp-line" aria-hidden="true"></div>

      <LandingVideo id="--cuhzXeCCI" title="Are You Ready for the SES?" />

      <div className="lp-line" aria-hidden="true"></div>

      <EbookOffer book={ebooks.ses} showEyebrow />

      <div className="lp-line" aria-hidden="true"></div>

      <section className="lp-container lp-bottom" data-reveal>
        <div className="lp-quote">
          <p>YOUR EXPERIENCE<br /><span className="o">GOT YOU HERE.</span></p>
          <p>YOUR STRATEGY<br /><span className="o">DETERMINES WHAT<br />COMES NEXT.</span></p>
        </div>
        <img className="lp-mid-butterfly" src={A + "assets/images/landing/ses-butterfly-mid.png"} alt="" />
        <Link className="lp-cta" to={APPLY_PATH}>BOOK A<br />DISCOVERY CALL</Link>
      </section>

      <div className="lp-line" aria-hidden="true"></div>
    </>
  );

  return (
    <LandingShell
      variant="ses"
      title="SES Leaders and Candidates"
      art={A + "assets/images/landing/ses-butterfly-hero.png"}
      footer={{ butterfly: A + 'assets/images/landing/ses-butterfly-footer.png' }}
    >
      {{ hero, actions, body }}
    </LandingShell>
  );
}
