import { useState, useEffect, useRef } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { social, resourcePaths, APPLY_PATH } from '../data/content.js';
const A = import.meta.env.BASE_URL;

const links = [
  { to: '/', label: 'HOME', end: true },
  { to: '/about', label: 'ABOUT AMY' },
  { to: '/services', label: 'SERVICES' },
  { to: '/blog', label: 'BLOG' },
  // The resumes library and the free workbooks sit under "Free Resources".
  { label: 'FREE RESOURCES', children: [
    { to: resourcePaths.resumesLibrary, label: 'Resumes Library' },
    { heading: 'E-Books' },
    { to: resourcePaths.sesWorkbook, label: 'Are You Ready for the SES? (Workbook)' },
    { to: resourcePaths.federalWorkbook, label: 'Federal to Contractor Workbook' },
  ] },
  // The resume sample galleries keep their own menu.
  { label: 'RESUME SAMPLES', children: [
    { to: resourcePaths.sesSamples, label: 'SES Resume Samples' },
    { to: resourcePaths.militarySamples, label: 'Military Transition Resume Samples' },
    { to: resourcePaths.governmentSamples, label: 'Government-to-Private-Sector Resume Samples' },
    { to: resourcePaths.corporateSamples, label: 'Corporate Executive Resume Samples' },
  ] },
  // Amy keeps her reviews on Upwork, so this one leaves the site.
  { href: social.upwork, label: 'TESTIMONIALS' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  // Which dropdown is open (by label), or null. Supports several menus.
  const [openSub, setOpenSub] = useState(null);
  const navRef = useRef(null);
  const close = () => { setOpen(false); setOpenSub(null); };

  // Click away from any open dropdown closes it.
  useEffect(() => {
    if (!openSub) return;
    const onDoc = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) setOpenSub(null);
    };
    document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, [openSub]);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link className="logo" to="/" aria-label="Transformations123 home" onClick={close}>
          <span className="logo-mark" aria-hidden="true"><img src={A + "assets/images/amy-logo.png"} alt="" /></span>
          <span className="logo-text">TRANSFORMATIONS<span className="logo-num">123</span></span>
        </Link>

        <button
          className="nav-toggle"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen(o => !o)}
        >
          <span></span><span></span><span></span>
        </button>

        <nav className={'main-nav' + (open ? ' is-open' : '')} ref={navRef}>
          <ul>
            {links.map(l => (
              l.children ? (
                <li key={l.label} className={'has-sub' + (openSub === l.label ? ' is-open' : '')}>
                  <button
                    type="button"
                    className="nav-sub-toggle"
                    aria-expanded={openSub === l.label}
                    onClick={() => setOpenSub(s => (s === l.label ? null : l.label))}
                  >
                    {l.label}
                    <svg className="nav-caret" viewBox="0 0 10 6" aria-hidden="true">
                      <path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                  <ul className="nav-sub">
                    {l.children.map(c => (
                      c.heading
                        ? <li key={c.heading} className="nav-sub-head">{c.heading}</li>
                        : <li key={c.label}>
                            <NavLink to={c.to} className={({ isActive }) => (isActive ? 'is-active' : undefined)} onClick={close}>{c.label}</NavLink>
                          </li>
                    ))}
                  </ul>
                </li>
              ) : (
                <li key={l.label}>
                  {l.href
                    ? <a href={l.href} target="_blank" rel="noopener noreferrer" onClick={close}>{l.label}</a>
                    : <NavLink to={l.to} end={l.end} className={({ isActive }) => (isActive ? 'is-active' : undefined)} onClick={close}>{l.label}</NavLink>}
                </li>
              )
            ))}
          </ul>
          <Link className="btn btn-orange nav-cta" to={APPLY_PATH} onClick={close}>BOOK A DISCOVERY CALL</Link>
        </nav>
      </div>
    </header>
  );
}
