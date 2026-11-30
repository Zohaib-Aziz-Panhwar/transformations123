import { Link } from 'react-router-dom';
import Layout from '../components/Layout.jsx';
import { APPLY_PATH } from '../data/content.js';
import { services } from '../data/services.js';
const A = import.meta.env.BASE_URL;

const audiences = [
  { to: '/government', img: 'government-leaders.jpg', alt: 'Government leaders', lines: ['GOVERNMENT', 'LEADERS'] },
  { to: '/ses', img: 'ses-leaders.jpg', alt: 'SES leaders and candidates', lines: ['SES LEADERS', 'AND CANDIDATES'] },
  { to: '/military', img: 'military-leaders.jpg', alt: 'Military leaders', lines: ['MILITARY', 'LEADERS'] },
  { to: '/corporate', img: 'corporate-executives.jpg', alt: 'Corporate executives', lines: ['CORPORATE', 'EXECUTIVES'] },
];

const videos = [
  { id: '4i3IcxrIUc4', title: 'Welcome to Transformations123' },
  { id: '0TKXbBzp6ZI', title: 'Why Career Strategy Comes Before AI' },
  { id: 'lCQwb27IkQw', title: 'What It’s Like to Work With Me' },
];


export default function Home() {
  return (
    <Layout>
      {/* ===== HERO (client template) ===== */}
      <section className="hero">
        {/* Phone layout: Amy's portrait and the big butterfly sit above the headline so nothing covers her face */}
        <div className="hero-mobile" aria-hidden="true">
          <img className="hero-mobile-amy" src={A + "assets/images/amy-mobile.jpg"} alt="" />
          <img className="hero-mobile-butterfly" src={A + "assets/images/landing/ses-butterfly-hero.png"} alt="" />
        </div>

        <img className="hero-butterfly" src={A + "assets/images/landing/ses-butterfly-hero.png"} alt="" aria-hidden="true" />

        <div className="container hero-inner">
          <h1 className="hero-title">
            <span className="line-white">EVERYONE HAS AI.</span>
            <span className="line-orange">NOT EVERYONE</span>
            <span className="line-orange">HAS A STRATEGY.</span>
          </h1>
          <span className="hero-rule" aria-hidden="true"></span>
        </div>
      </section>

      {/* ===== INTRO ===== */}
      <section className="intro">
        <div className="container" data-reveal>
          <h2 className="intro-title">
            You&rsquo;ve built the experience. <span className="accent">Let&rsquo;s build what&rsquo;s next.</span>
          </h2>
          <p className="intro-copy">
            I help leaders and professionals translate experience into executive value,{' '}<br />
            stand out from the noise, and secure opportunities that align{' '}<br />
            with impact and achievement.
          </p>
          <p className="intro-copy">
            Transformations123 is the executive career practice of Amy Sindicic, a Board-Certified
            Career Coach and executive resume writer. I work with government leaders, Senior
            Executive Service (SES) candidates, transitioning military officers, and corporate
            executives who are ready for their next leadership role. Together we clarify your market
            value, build a resume and LinkedIn profile that speak to the people who make hiring
            decisions, and prepare you to interview with confidence. The goal is not just a stronger
            document &mdash; it is a clear strategy that positions your experience for the
            opportunities you actually want.
          </p>
        </div>
      </section>

      {/* ===== VIDEOS ===== */}
      <section className="home-videos">
        <div className="container">
          <div className="hv-grid">
            {videos.map((v, i) => (
              <div className="hv-item" key={v.id} data-reveal style={{ transitionDelay: `${i * 90}ms` }}>
                <h3 className="hv-title">{v.title}</h3>
                <div className="hv-frame">
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${v.id}`}
                    title={v.title}
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  ></iframe>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== WHO I HELP ===== */}
      <section className="who" id="who">
        <div className="container">
          <h2 className="section-heading" data-reveal><span>WHO I HELP</span></h2>
          <div className="who-grid">
            {audiences.map((a, i) => (
              <Link className="who-card" to={a.to} key={a.to} state={{ from: '/#who' }} data-reveal style={{ transitionDelay: `${i * 90}ms` }}>
                <div className="who-img"><img src={`${A}assets/images/${a.img}`} alt={a.alt} /><span className="who-more">Explore <i>&rarr;</i></span></div>
                <div className="who-caption">
                  <h3>{a.lines[0]}<br />{a.lines[1]}</h3>
                  <span className="dash"></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== SERVICES ===== */}
      <section className="services">
        <div className="container">
          <h2 className="section-heading" data-reveal><span>SERVICES</span></h2>
          <div className="services-grid">
            {services.filter(s => !s.listOnly).map((s, i) => (
              <Link className="service" to={`/services/${s.slug}`} key={s.slug} data-reveal style={{ transitionDelay: `${i * 70}ms` }}>
                <h3>{s.name[0]}<br />{s.name[1]}</h3>
                <span className="dash"></span>
                <p>{s.tagline}</p>
                <span className="service-more">Explore &rarr;</span>
              </Link>
            ))}
          </div>
          <div className="services-cta" data-reveal>
            <Link className="btn btn-orange btn-wide" to="/services">
              FOR A FULL LIST OF SERVICES CLICK HERE
              <svg className="arrow" viewBox="0 0 40 16" aria-hidden="true"><path d="M0 8h34M27 1l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </Link>
          </div>
        </div>
      </section>

      {/* ===== CTA STRIP ===== */}
      <section className="cta-strip">
        <div className="container">
          <div className="cta-strip-inner" data-reveal>
            <img className="cta-strip-butterfly" src={A + "assets/images/landing/ses-butterfly-hero.png"} alt="" aria-hidden="true" />
            <div className="cta-strip-text">
              <p className="cta-strip-eyebrow">READY FOR WHAT&rsquo;S NEXT?</p>
              <h2>Let&rsquo;s build the strategy behind your next move.</h2>
              <p className="cta-strip-copy">A focused conversation about where your experience creates the most value, and how to take it to market.</p>
            </div>
            <Link className="btn btn-orange btn-wide cta-strip-btn" to={APPLY_PATH}>
              BOOK A DISCOVERY CALL
              <svg className="arrow" viewBox="0 0 40 16" aria-hidden="true"><path d="M0 8h34M27 1l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
