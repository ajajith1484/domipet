import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import { posts } from './articles.json';
import { clinic, highlights, pets, photos, questions, reviews, services, steps } from './content.js';
import { Button, CARD, Eyebrow, INK, Icon, IconTile, PawWalk, Reveal, RoundButton, SectionHeader, Stroke, Words, lift, liftLeft, liftRight, nudge, photoLift, press, spring, useColumns } from './ui.jsx';
import { ArticleCard } from './Pages.jsx';

const img = (name) => `/images/${name}`;

function Stars({ animated }) {
  return (
    <div className="stars" role="img" aria-label="5 out of 5 stars">
      {[0, 1, 2, 3, 4].map((i) => (animated
        ? <Reveal key={i} from={{ opacity: 0, rotate: -60, scale: 0 }} transition={spring(0.7 + i * 0.08, 0.6, 0.3)} amount={0}><Icon name="star" size={20} solid /></Reveal>
        : <Icon key={i} name="star" size={20} solid />))}
    </div>
  );
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container">
        <div className="hero-text">
          <Reveal from={{ opacity: 0, y: 16 }}><Eyebrow>TRUSTED VET CARE SINCE 2014</Eyebrow></Reveal>
          <Words as="h1" hero>Where every pet feels at home.</Words>
          <Reveal transition={spring(0.25)}><p className="lead">Gentle check-ups, vaccinations, dental care and surgery for dogs, cats and small pets, from a team that treats them like family.</p></Reveal>
          <Reveal className="buttons" transition={spring(0.35)}><Button to="/#contact">Book a visit</Button><Button to="/#services" plain>Explore services</Button></Reveal>
          <Reveal className="rating" transition={spring(0.45)}><Stars animated /><p>4.9 rating from 1,200+ happy pet parents</p></Reveal>
        </div>
        <Reveal className="hero-visual" from={{ opacity: 0, y: 20, scale: 0.94 }} transition={spring(0.15, 0.9)}>
          <motion.div className="hero-card" whileHover={{ rotate: -1.5, scale: 1.02, boxShadow: `10px 10px 0px 0px ${INK}`, transition: spring(0, 0.4, 0.5) }} whileTap={{ rotate: 0, scale: 0.97, transition: spring(0, 0.4, 0.4) }}>
            <img src={img('YCPfcW9XqTrxmNy8DYJ8laqb3Jg.png')} alt="Happy golden retriever and tabby cat lying together on a yellow background" />
          <motion.div className="badge" initial={{ opacity: 0.001, rotate: -30, scale: 0.3 }} animate={{ opacity: 1, rotate: -4, scale: 1 }} transition={spring(0.5, 0.7, 0.45)}>
            <img src="/logo.svg" alt="" /><span>Since 2014</span>
          </motion.div>
          <motion.a className="pill" href={clinic.tel} initial={{ opacity: 0.001, rotate: -30, scale: 0.3 }} animate={{ opacity: 1, rotate: -3, scale: 1 }} transition={spring(0.75, 0.7, 0.45)}>
            <span className="tile yellow"><Icon name="phone" size={15} weight={2.4} /></span>24/7 Emergency line
          </motion.a>
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
}

function Reviews() {
  const columns = useColumns();
  const starts = { 3: [0, 2], 2: [0, 2, 3], 1: [0, 1, 2, 3, 4] }[columns];
  const [page, setPage] = useState(0);
  const current = Math.min(page, starts.length - 1);
  const go = (step) => setPage((current + step + starts.length) % starts.length);
  return (
    <section id="reviews" className="section">
      <div className="container">
        <SectionHeader eyebrow="HAPPY PET PARENTS" title="Loved by pets (and their humans)" />
        <Reveal className="slider" from={CARD} transition={spring(0.1)}>
          <div className="review-cards" aria-live="polite">
            <AnimatePresence mode="popLayout" initial={false}>
              {reviews.slice(starts[current], starts[current] + columns).map((r) => (
                <motion.article key={r.name} layout className="card review" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={spring(0, 0.4, 0.1)}>
                  <div className="quote"><Stars /><p>{r.text}</p></div>
                  <div className="author"><img src={img(r.image)} alt={r.alt} /><div><h4>{r.name}</h4><p className="small">{r.pet}</p></div></div>
                </motion.article>
              ))}
            </AnimatePresence>
          </div>
          <div className="controls">
            <RoundButton label="Previous reviews" icon="back" onClick={() => go(-1)} />
            <div className="dots">{starts.map((s, i) => <motion.span key={s} layout className={i === current ? 'on' : ''} transition={spring(0, 0.4, 0.1)} />)}</div>
            <RoundButton label="Next reviews" icon="arrow" onClick={() => go(1)} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Viewer({ index, setIndex }) {
  const dialog = useRef(null);
  const step = (n) => setIndex((i) => (i + n + photos.length) % photos.length);
  useEffect(() => {
    const before = document.activeElement;
    const overflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    dialog.current.querySelector('button').focus();
    const onKey = (e) => {
      if (e.key === 'Escape') setIndex(null);
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
      if (e.key === 'Tab') {
        const all = [...dialog.current.querySelectorAll('button')];
        const edge = e.shiftKey ? all[0] : all.at(-1);
        if (document.activeElement === edge) { e.preventDefault(); (e.shiftKey ? all.at(-1) : all[0]).focus(); }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => { window.removeEventListener('keydown', onKey); document.documentElement.style.overflow = overflow; before?.focus?.({ preventScroll: true }); };
  }, []);
  const [src, alt] = photos[index];
  return (
    <motion.div className="viewer" ref={dialog} role="dialog" aria-modal="true" aria-label="Clinic photos" onClick={(e) => e.target === e.currentTarget && setIndex(null)}
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
      <motion.div className="viewer-body" initial={{ y: 40, scale: 0.97 }} animate={{ y: 0, scale: 1 }} exit={{ y: 40, scale: 0.97 }} transition={spring(0, 0.4, 0.1)}>
        <button type="button" className="close" aria-label="Close photos" onClick={() => setIndex(null)}><Stroke d="M6 6L18 18M18 6L6 18" /></button>
        <div className="viewer-panel">
          <div className="viewer-photo"><AnimatePresence initial={false}><motion.img key={src} src={img(src)} alt={alt} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={spring(0, 0.4, 0.1)} /></AnimatePresence></div>
          <div className="viewer-controls">
            <RoundButton label="Previous photo" icon="back" onClick={() => step(-1)} />
            <span className="count" aria-live="polite">{index + 1} / {photos.length}</span>
            <RoundButton label="Next photo" icon="arrow" onClick={() => step(1)} />
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function Gallery() {
  const [open, setOpen] = useState(null);
  return (
    <section id="gallery" className="section flush">
      <div className="container">
        <SectionHeader eyebrow="INSIDE OUR CLINIC" title="Calm spaces, caring hands" />
        <div className="photo-grid">
          {photos.slice(0, 4).map(([src, alt], i) => (
            <Reveal as="button" type="button" key={src} className="photo" from={CARD} transition={spring(i * 0.08)} hover={photoLift} tap={press} aria-label={`Open photo: ${alt}`} onClick={() => setOpen(i)}><img src={img(src)} alt="" loading="lazy" /></Reveal>
          ))}
        </div>
        <motion.button type="button" className="btn plain more" whileHover={nudge} onClick={() => setOpen(0)}>
          <motion.span className="paw" animate={{ scale: 1.15 }} transition={{ duration: 0.5, ease: [0.45, 0, 0.55, 1], repeat: Infinity, repeatType: 'mirror', repeatDelay: 1.2 }}><Icon name="images" size={20} /></motion.span>
          See more photos
        </motion.button>
      </div>
      {createPortal(<AnimatePresence>{open !== null && <Viewer index={open} setIndex={setOpen} />}</AnimatePresence>, document.body)}
    </section>
  );
}

function Question({ q, a, delay }) {
  const [open, setOpen] = useState(false);
  const change = spring(0, 0.4, 0.1);
  return (
    <Reveal className="question-wrap" from={CARD} transition={spring(delay)}>
      <motion.div className="question" initial={false} animate={{ backgroundColor: open ? '#ffeca8' : '#ffffff' }} transition={change}>
        <button type="button" aria-expanded={open} onClick={() => setOpen(!open)}>
          <h4>{q}</h4>
          <motion.span className="toggle" initial={false} animate={{ rotate: open ? 45 : 0 }} transition={change}><Icon name="plus" size={20} weight={2.4} /></motion.span>
        </button>
        <motion.div className="answer" initial={false} animate={{ height: open ? 'auto' : 0, opacity: open ? 1 : 0, visibility: open ? 'visible' : 'hidden' }} transition={change}><p>{a}</p></motion.div>
      </motion.div>
    </Reveal>
  );
}

// Set VITE_FORM_ENDPOINT to an address that accepts a JSON POST to receive bookings.
const ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT;

function BookingForm() {
  const [state, setState] = useState('idle');
  const pet = useColumns() === 1 ? 'Pet’s name & type' : 'Pet’s name';
  const submit = async (e) => {
    e.preventDefault();
    if (!ENDPOINT) { setState('unconnected'); return; }
    const form = e.currentTarget;
    setState('sending');
    try {
      const res = await fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(Object.fromEntries(new FormData(form))) });
      if (!res.ok) throw new Error(res.statusText);
      form.reset();
      setState('sent');
    } catch { setState('failed'); }
  };
  const label = { sending: 'Sending…', sent: 'Message sent!', failed: 'Try again' }[state] ?? 'Send message';
  return (
    <Reveal as="form" className="form" from={{ opacity: 0, y: 30 }} transition={spring(0.15)} onSubmit={submit}>
      <div className="fields">
        <input name="Name" aria-label="Your name" placeholder="Your name" autoComplete="name" required />
        <input name="Email" type="email" aria-label="Email address" placeholder="Email address" autoComplete="email" required />
      </div>
      <div className="fields">
        <input name="Phone" type="tel" aria-label="Phone number" placeholder="Phone number" autoComplete="tel" required />
        <div className="optional"><input name="Pet" aria-label={`${pet} (optional)`} placeholder={pet} /><span aria-hidden="true">(optional)</span></div>
      </div>
      <textarea name="Message" aria-label="How can we help your pet?" placeholder="How can we help your pet?" required />
      <motion.button type="submit" className="btn send" disabled={state === 'sending'} whileHover={{ backgroundColor: '#ffeca8', boxShadow: `5px 5px 0px 0px ${INK}`, transition: spring(0, 0.3, 0.3) }}>{label}</motion.button>
      <p className="form-note" role="status">{state === 'unconnected' && 'This form is not connected yet, so nothing was sent. Please call or email instead.'}</p>
    </Reveal>
  );
}

const contacts = [['phone', clinic.phone, clinic.tel], ['mail', clinic.email, clinic.mail], ['pin', clinic.address, clinic.map], ['clock', clinic.hours]];

export default function Home() {
  return (
    <>
      <Hero />
      <section id="services" className="section">
        <div className="container">
          <SectionHeader eyebrow="OUR SERVICES" title="Complete care for every stage of life" lead="From the first puppy check-up to golden-age comfort, everything your pet needs under one roof." />
          <div className="service-cards">
            {services.map((s, i) => (
              <Reveal key={s.title} className="card service" from={CARD} transition={spring(i * 0.08)} hover={lift} tap={press}>
                <IconTile name={s.icon} tone={s.tone} size={32} delay={0.25 + i * 0.08} />
                <div><h3>{s.title}</h3><p>{s.text}</p></div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="section">
        <div className="container about">
          <Reveal className="about-visual" from={{ opacity: 0, x: -40 }}>
            <img src={img('R3jA2YDq2dRFi6ZbKLKDgpent8.jpg')} alt="Smiling vet petting a beagle on the exam table" />
            <motion.div className="years" animate={{ rotate: -4 }} transition={{ duration: 2.6, ease: [0.45, 0, 0.55, 1], repeat: Infinity, repeatType: 'mirror' }}><strong>10+</strong><span>years of caring</span></motion.div>
          </Reveal>
          <div className="about-text">
            <SectionHeader eyebrow="ABOUT DOMIPET" title="A clinic that feels like family" />
            <Reveal transition={spring(0.1)}><p>Domipet started with one simple idea: vet visits should feel calm, kind and stress-free. Our team of experienced vets and nurses takes the time to listen, explain every step and treat your pet like one of our own.</p></Reveal>
            <Reveal className="highlights" transition={spring(0.2)}>
              {highlights.map((h, i) => <div key={h.title}><IconTile name={h.icon} tone={h.tone} size={24} delay={0.25 + i * 0.08} className="mid" /><div><h4>{h.title}</h4><p className="small">{h.text}</p></div></div>)}
            </Reveal>
            <Reveal transition={spring(0.3)}><Button to="/#contact">Book a visit</Button></Reveal>
          </div>
        </div>
      </section>

      <section id="pets" className="section">
        <div className="container">
          <SectionHeader eyebrow="WHO WE CARE FOR" title="Big, small, furry or feathered" lead="Every species gets a vet who knows them well, with care plans made for their size, age and personality." />
          <div className="pet-cards">
            {pets.map((p, i) => (
              <Reveal key={p.title} className="card pet" from={CARD} transition={spring(i * 0.07)} hover={i % 2 ? liftRight : liftLeft} tap={press}><img src={img(p.image)} alt={p.alt} loading="lazy" /><h4>{p.title}</h4></Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="process" className="section band-section">
        <Reveal className="container band" from={{ opacity: 0, y: 30, scale: 0.98 }}>
          <SectionHeader eyebrow="HOW IT WORKS" title="Booking a visit is easy as 1, 2, 3" />
          <div className="steps">
            {steps.map((s, i) => (
              <Reveal key={s.title} className="card step" from={CARD} transition={spring(i * 0.1)} hover={lift}>
                <Reveal className="number" from={{ opacity: 0, rotate: -25, scale: 0.4 }} transition={spring(0.3 + i * 0.12, 0.6, 0.3)} amount={0.2} hover={{ rotate: 10, scale: 1.1, transition: spring(0, 0.35, 0.4) }}>{i + 1}</Reveal>
                <h3>{s.title}</h3><p>{s.text}</p>
              </Reveal>
            ))}
          </div>
        </Reveal>
      </section>

      <Reviews />
      <Gallery />

      <section id="blog" className="section flush">
        <div className="container">
          <SectionHeader eyebrow="FROM OUR VETS" title="Pet care tips & stories" />
          <div className="articles">{posts.slice(0, 3).map((p, i) => <ArticleCard key={p.slug} post={p} delay={i * 0.08} />)}</div>
          <Button to="/blog" plain>View all articles</Button>
        </div>
      </section>

      <section id="faq" className="section flush">
        <div className="container faq">
          <Reveal className="faq-intro">
            <PawWalk /><Eyebrow>FAQ</Eyebrow>
            <Words>Questions? We’ve got answers</Words>
            <p className="lead">Can’t find what you’re looking for? Our friendly team is happy to help.</p>
            <motion.a className="call" href={clinic.tel} whileHover={lift} whileTap={press}><IconTile name="phone" tone="green" size={22} className="call-tile" /><span><small>Call us any time</small><strong>{clinic.phone}</strong></span></motion.a>
          </Reveal>
          <div className="questions">{questions.map(([q, a], i) => <Question key={q} q={q} a={a} delay={i * 0.06} />)}</div>
        </div>
      </section>

      <section id="contact" className="section flush">
        <Reveal className="container booking" from={{ opacity: 0, y: 40, scale: 0.97 }}>
          <Reveal className="info">
            <PawWalk /><Eyebrow>BOOK A VISIT</Eyebrow>
            <Words>Let’s give your pet the care they deserve</Words>
            <p className="lead dark">Send us a message and our team will get back to you within one business day to find the perfect time.</p>
            <div className="contacts">
              {contacts.map(([icon, text, href], i) => {
                const body = <><IconTile name={icon} tone="white" size={20} delay={0.25 + i * 0.08} className="dot" /><span>{text}</span></>;
                return href
                  ? <motion.a key={icon} href={href} whileHover={{ x: 6, transition: spring(0, 0.35, 0.4) }} whileTap={press}>{body}</motion.a>
                  : <div key={icon}>{body}</div>;
              })}
            </div>
          </Reveal>
          <BookingForm />
        </Reveal>
      </section>
    </>
  );
}
