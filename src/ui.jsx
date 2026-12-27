import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import icons from './icons.json';

export const INK = 'rgb(61, 44, 30)';
export const spring = (delay = 0, duration = 0.7, bounce = 0.2) => ({ type: 'spring', delay, duration, bounce });
const hoverSpring = spring(0, 0.35, 0.25);
export const lift = { y: -6, boxShadow: `8px 10px 0px 0px ${INK}`, transition: hoverSpring };
export const liftLeft = { ...lift, rotate: -2 };
export const liftRight = { ...lift, rotate: 2 };
export const photoLift = { y: -4, scale: 1.02, boxShadow: `7px 8px 0px 0px ${INK}`, transition: hoverSpring };
export const press = { rotate: 0, scale: 0.97, transition: spring(0, 0.25, 0.3) };
export const nudge = { y: -3, boxShadow: `5px 6px 0px 0px ${INK}`, transition: spring(0, 0.3, 0.3) };
// Buttons grow their shadow, pale ones also change colour, and the arrow slides.
export const push = (plain) => ({ rest: { boxShadow: `3px 3px 0px 0px ${INK}`, backgroundColor: plain ? '#ffffff' : '#ffcc00' }, hover: { boxShadow: `5px 5px 0px 0px ${INK}`, backgroundColor: plain ? '#ffeca8' : '#ffcc00' } });
const slide = { rest: { x: 0 }, hover: { x: 4 } };
export const pop = (scale) => ({ scale, transition: spring(0, 0.4, 0.5) });
const wiggle = { rotate: -8, scale: 1.12, transition: spring(0, 0.35, 0.4) };
const SETTLED = { opacity: 1, x: 0, y: 0, rotate: 0, scale: 1 };

const tags = { div: motion.div, form: motion.form, button: motion.button, link: motion.create(Link) };

// Springs in once, when it enters the viewport.
export function Reveal({ as = 'div', from = { opacity: 0, y: 32 }, transition = spring(), amount = 0.15, hover, tap, ...rest }) {
  const Tag = tags[as];
  return <Tag initial={from} whileInView={{ ...SETTLED, transition }} viewport={{ once: true, amount }} whileHover={hover} whileTap={tap} {...rest} />;
}
export const CARD = { opacity: 0, y: 40 };

export function Icon({ name, size = 24, weight = 2, solid, className }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      {icons[name].map((p, i) => (p.stroke
        ? <path key={i} d={p.d} transform={p.t} fill="none" stroke="currentColor" strokeWidth={weight} strokeLinecap="round" strokeLinejoin="round" />
        : solid && <path key={i} d={p.d} transform={p.t} fill="currentColor" />))}
    </svg>
  );
}

export function Stroke({ d, size = 22 }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true"><path d={d} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg>;
}

export function IconTile({ name, tone, size, delay = 0.25, className = '' }) {
  return (
    <Reveal className={`tile ${tone} ${className}`} from={{ opacity: 0, rotate: -20, scale: 0.5 }} transition={spring(delay, 0.6, 0.3)} amount={0.2} hover={wiggle}>
      <Icon name={name} size={size} />
    </Reveal>
  );
}

const MLink = motion.create(Link);
export function Button({ to, children, plain, arrow = !plain, className = '', onClick }) {
  return (
    <MLink to={to} onClick={onClick} initial={false} animate="rest" whileHover="hover" variants={push(plain)} transition={spring(0, 0.3, 0.3)} className={`btn ${plain ? 'plain' : ''} ${className}`}>
      {children}{arrow && <motion.span variants={slide} transition={spring(0, 0.3, 0.3)}><Icon name="arrow" size={18} weight={2.2} /></motion.span>}
    </MLink>
  );
}
export const PopLink = ({ scale = 1.05, ...rest }) => <MLink whileHover={pop(scale)} {...rest} />;
export function Logo() {
  return (
    <PopLink to="/" className="logo" whileTap={{ scale: 0.9, transition: spring(0, 0.25, 0.4) }}>
      <motion.img src="/logo.svg" alt="" whileHover={{ rotate: -12, scale: 1.15, transition: spring(0, 0.4, 0.5) }} whileTap={{ rotate: 14, scale: 0.8, transition: spring(0, 0.25, 0.4) }} />Domipet
    </PopLink>
  );
}
export function RoundButton({ label, icon, onClick }) {
  return <motion.button type="button" className="round" aria-label={label} whileHover={nudge} onClick={onClick}><Icon name={icon} size={22} weight={2.4} /></motion.button>;
}

export function Eyebrow({ children }) {
  return (
    <div className="eyebrow">
      <motion.span className="paw" animate={{ rotate: -14, scale: 1.1 }} transition={{ duration: 0.35, ease: [0.45, 0, 0.55, 1], repeat: Infinity, repeatType: 'mirror', repeatDelay: 1.8 }}>
        <Icon name="paw" size={18} />
      </motion.span>
      <span>{children}</span>
    </div>
  );
}

export function Words({ as: Tag = 'h2', children, hero }) {
  const from = { opacity: 0.001, y: hero ? 24 : 18, filter: `blur(${hero ? 6 : 4}px)` };
  const to = { opacity: 1, y: 0, filter: 'blur(0px)' };
  const play = hero ? { animate: 'show' } : { whileInView: 'show', viewport: { once: true, amount: 0.3 } };
  const words = children.split(' ');
  return (
    <Tag aria-label={children}>
      <motion.span className="words" aria-hidden="true" initial="hide" {...play}>
        {words.map((w, i) => (
          <span key={i}><motion.span className="word" variants={{ hide: from, show: { ...to, transition: spring(i * (hero ? 0.05 : 0.1), hero ? 0.7 : 0.6) } }}>{w}</motion.span>{i < words.length - 1 && ' '}</span>
        ))}
      </motion.span>
    </Tag>
  );
}

export function SectionHeader({ eyebrow, title, lead }) {
  return (
    <Reveal className="header">
      <PawWalk />
      <Eyebrow>{eyebrow}</Eyebrow>
      <Words>{title}</Words>
      {lead && <p className="lead">{lead}</p>}
    </Reveal>
  );
}

const PAW = 'M240,108a28,28,0,1,1-28-28A28,28,0,0,1,240,108ZM72,108a28,28,0,1,0-28,28A28,28,0,0,0,72,108ZM92,88A28,28,0,1,0,64,60,28,28,0,0,0,92,88Zm72,0a28,28,0,1,0-28-28A28,28,0,0,0,164,88Zm23.12,60.86a35.3,35.3,0,0,1-16.87-21.14,44,44,0,0,0-84.5,0A35.25,35.25,0,0,1,69,148.82,40,40,0,0,0,88,224a39.48,39.48,0,0,0,15.52-3.13,64.09,64.09,0,0,1,48.87,0,40,40,0,0,0,34.73-72Z';
const Print = ({ size, rotate }) => <svg width={size} height={size} viewBox="0 0 256 256" style={{ transform: `rotate(${rotate}deg)` }}><path d={PAW} fill={INK} /></svg>;
const FADE = [1, 0.55, 0.25];

function useScrollDelta(handler) {
  const latest = useRef(handler);
  latest.current = handler;
  useEffect(() => {
    let last = window.scrollY;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const delta = window.scrollY - last;
        last = window.scrollY;
        if (delta) latest.current(delta);
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(frame); };
  }, []);
}

// Prints that walk down the right edge and back up the left one.
export function PawTrail() {
  const box = useRef(null);
  const walk = useRef({ dir: 1, travelled: 0, id: 0 });
  const [prints, setPrints] = useState([]);
  useScrollDelta((delta) => {
    const w = walk.current;
    const dir = delta > 0 ? 1 : -1;
    w.travelled += Math.abs(delta);
    if (dir !== w.dir) { w.dir = dir; w.travelled = 110; }
    if (w.travelled < 110) return;
    w.travelled %= 110;
    const rect = box.current.getBoundingClientRect();
    const y = window.innerHeight * (dir === 1 ? 0.7 : 0.3) - rect.top;
    if (y < 0 || y > rect.height - 20) return;
    w.id += 1;
    const print = { id: w.id, y, dir, alt: w.id % 2 === 0 };
    setPrints((old) => [print, ...old].slice(0, 3));
  });
  return (
    <div className="trail" ref={box} aria-hidden="true">
      <AnimatePresence>
        {prints.map((p, i) => (
          <motion.div key={p.id} style={{ position: 'absolute', top: p.y, [p.dir === 1 ? 'left' : 'right']: 1 + (p.alt ? 11 : 0) }}
            initial={{ opacity: 0, scale: 0.4 }} animate={{ opacity: FADE[i], scale: 1 }} exit={{ opacity: 0, scale: 0.6 }} transition={{ type: 'spring', stiffness: 500, damping: 30 }}>
            <Print size={20} rotate={p.dir === 1 ? (p.alt ? 195 : 165) : (p.alt ? 15 : 345)} />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

// The phone version: six prints in a row above each heading.
export function PawWalk() {
  const box = useRef(null);
  const travelled = useRef(0);
  const [{ head, dir }, setWalk] = useState({ head: 2, dir: 1 });
  useScrollDelta((delta) => {
    const rect = box.current.getBoundingClientRect();
    if (!rect.width || rect.bottom < 0 || rect.top > window.innerHeight) return;
    travelled.current += Math.abs(delta);
    const next = delta > 0 ? 1 : -1;
    const count = Math.floor(travelled.current / 45);
    travelled.current %= 45;
    setWalk((s) => {
      const n = next !== s.dir ? Math.max(count, 1) : count;
      return n ? { head: (((s.head + next * n) % 6) + 6) % 6, dir: next } : s;
    });
  });
  return (
    <div className="walk" ref={box} aria-hidden="true">
      {Array.from({ length: 6 }, (_, i) => {
        const opacity = FADE[((head - i) * dir + 12) % 6] ?? 0;
        return (
          <motion.div key={i} style={{ y: i % 2 ? 5 : -5 }} initial={false} animate={{ opacity, scale: opacity ? 1 : 0.6 }} transition={{ type: 'spring', stiffness: 500, damping: 32 }}>
            <Print size={18} rotate={dir === 1 ? (i % 2 ? 100 : 80) : (i % 2 ? 280 : 260)} />
          </motion.div>
        );
      })}
    </div>
  );
}

export function useColumns() {
  const read = () => (window.innerWidth >= 1200 ? 3 : window.innerWidth >= 810 ? 2 : 1);
  const [n, setN] = useState(read);
  useEffect(() => {
    const update = () => setN(read());
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);
  return n;
}
