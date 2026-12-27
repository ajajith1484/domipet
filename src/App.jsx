import { useEffect, useState } from 'react';
import { Link, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig, motion } from 'motion/react';
import { posts } from './articles.json';
import { clinic, menu } from './content.js';
import { Button, Icon, Logo, PawTrail, Stroke, spring } from './ui.jsx';
import Home from './Home.jsx';
import { Article, Blog, Legal, NotFound } from './Pages.jsx';

function Nav() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  useEffect(() => setOpen(false), [location]);
  const links = menu.map(([label, id]) => <Link key={id} to={`/#${id}`} onClick={() => setOpen(false)}>{label}</Link>);
  return (
    <header className="nav-wrap">
      <nav className="nav" aria-label="Main">
        <div className="bar">
          <Logo />
          <div className="links">{links}</div>
          <Button to="/#contact" className="nav-cta">Book a visit</Button>
          <button type="button" className="burger" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="drawer" onClick={() => setOpen(!open)}><Stroke d={open ? 'M6 6L18 18M18 6L6 18' : 'M4 6H20M4 12H20M4 18H20'} /></button>
        </div>
        <motion.div id="drawer" className="drawer" initial={false} animate={{ height: open ? 'auto' : 0, opacity: open ? 1 : 0, visibility: open ? 'visible' : 'hidden' }} transition={spring(0, 0.45, 0.15)}>
          <div>{links}<Button to="/#contact" onClick={() => setOpen(false)}>Book a visit</Button></div>
        </motion.div>
      </nav>
    </header>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="columns">
          <div className="brand">
            <Logo />
            <p>Caring vets for dogs, cats and small pets, from first check-up to golden years. Here for every purr, wag and wiggle.</p>
            <div className="social">{['instagram', 'facebook', 'youtube'].map((s) => <motion.a key={s} href={`https://${s}.com`} aria-label={s} whileHover={{ y: -3, transition: spring(0, 0.3, 0.2) }}><Icon name={s} size={22} /></motion.a>)}</div>
          </div>
          <div className="foot-menu"><strong>Menu</strong>{menu.map(([label, id]) => <Link key={id} to={`/#${id}`}>{label}</Link>)}</div>
          <div className="foot-contact"><strong>Contact</strong>
            <a href={clinic.tel}><Icon name="phone" size={20} />{clinic.phone}</a>
            <a href={clinic.mail}><Icon name="mail" size={20} />{clinic.email}</a>
            <a href={clinic.map}><Icon name="pin" size={20} />{clinic.address}</a>
          </div>
          <div className="foot-hours"><strong>Opening hours</strong>
            <p><span>Mon – Fri</span><b>09:00 – 18:00</b></p><p><span>Saturday</span><b>10:00 – 16:00</b></p><p><span>Sunday</span><b>Closed</b></p>
            <small>Emergency line open 24/7</small>
          </div>
        </div>
        <div className="bottom">
          <p>© 2026 Domipet Vet. All rights reserved.</p>
          <div><Link to="/privacy-policy">Privacy Policy</Link><Link to="/terms-and-conditions">Terms & Conditions</Link><a href="#top" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>Back to top ↑</a></div>
        </div>
      </div>
    </footer>
  );
}

const TITLES = { '/': 'Friendly Vet Clinic for Dogs, Cats & Small Pets', '/blog': 'Blog', '/privacy-policy': 'Privacy Policy', '/terms-and-conditions': 'Terms & Conditions' };

function usePagePosition() {
  const { pathname, hash, key } = useLocation();
  useEffect(() => {
    const post = posts.find((p) => pathname === `/blog/${p.slug}`);
    document.title = `Domipet — ${post?.title ?? TITLES[pathname] ?? 'Page not found'}`;
  }, [pathname]);
  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1));
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!target) { window.scrollTo({ top: 0, behavior: 'instant' }); return undefined; }
    // An open phone menu changes the page height while it closes, so wait for it.
    const wait = document.getElementById('drawer')?.offsetHeight ? 600 : 0;
    const timer = setTimeout(() => target.scrollIntoView({ behavior: calm ? 'auto' : 'smooth' }), wait);
    return () => clearTimeout(timer);
  }, [pathname, hash, key]);
}

export default function App() {
  usePagePosition();
  return (
    <MotionConfig reducedMotion="user">
      <div className="site">
        <Nav />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<Article />} />
            <Route path="/privacy-policy" element={<Legal id="privacy-policy" title="Privacy Policy" />} />
            <Route path="/terms-and-conditions" element={<Legal id="terms-and-conditions" title="Terms & Conditions" />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <PawTrail />
        <Footer />
      </div>
    </MotionConfig>
  );
}
