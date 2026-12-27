import { Link, useParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { legal, posts } from './articles.json';
import { tones } from './content.js';
import { Button, CARD, Eyebrow, Icon, PawWalk, PopLink, Reveal, lift, press, spring } from './ui.jsx';

const short = (date) => date.replace(/^(\w{3})\w*/, '$1');

export function ArticleCard({ post, delay = 0, compact }) {
  return (
    <Reveal as="link" to={`/blog/${post.slug}`} className={`card article ${compact ? 'compact' : ''}`} from={CARD} transition={spring(delay)} hover={lift} tap={press}>
      <motion.div className="cover" whileHover={{ scale: 1.06, transition: spring(0, 0.35, 0.4) }}><img src={`/images/${post.image}`} alt={post.alt} loading="lazy" /></motion.div>
      <div className="article-body">
        <div className="meta"><span className={`tag ${tones[post.category]}`}>{post.category}</span><time>{short(post.date)}</time></div>
        <h3>{post.title}</h3>
        <p>{post.intro}</p>
      </div>
      <span className="read">Read article<Icon name="arrow" size={18} weight={2.2} /></span>
    </Reveal>
  );
}

const Back = ({ to, children }) => <PopLink scale={1.04} to={to} className="btn plain back">← {children}</PopLink>;

// Article text is our own local content, with simple links and line breaks in it.
function RichText({ blocks }) {
  return blocks.filter(([, text]) => text.length).map(([tag, text], i) => {
    if (Array.isArray(text)) { const List = tag; return <List key={i}>{text.map((t) => <li key={t}>{t}</li>)}</List>; }
    const Tag = tag;
    return <Tag key={i} dangerouslySetInnerHTML={{ __html: text }} />;
  });
}

export function Blog() {
  return (
    <section className="page">
      <Back to="/">Back to home</Back>
      <div className="page-heading"><PawWalk /><Eyebrow>THE DOMIPET BLOG</Eyebrow><h1>Pet care tips & stories</h1><p className="lead">Tips and stories from our vets to keep your pet happy and healthy.</p></div>
      <div className="articles list">{posts.map((p, i) => <ArticleCard key={p.slug} post={p} delay={(i % 3) * 0.08} compact />)}</div>
    </section>
  );
}

export function Article() {
  const { slug } = useParams();
  const post = posts.find((p) => p.slug === slug);
  if (!post) return <NotFound />;
  const related = posts.filter((p) => p.category === post.category && p !== post).slice(0, 2);
  const tone = tones[post.category];
  return (
    <>
      <article className="post">
        <Back to="/blog">Back to blog</Back>
        <div className="meta big"><span className={`tag ${tone}`}>{post.category}</span><time>{post.date}</time></div>
        <h1>{post.title}</h1>
        <p className="lead">{post.intro}</p>
        <div className="post-cover"><div className={tone} /><img src={`/images/${post.image}`} alt={post.alt} /></div>
        <div className="rich"><RichText blocks={post.body} /></div>
      </article>
      <section className="related">
        <div className="related-head"><PawWalk /><h3>Related articles</h3></div>
        <div className="related-list">{related.map((p) => <ArticleCard key={p.slug} post={p} compact />)}</div>
        <div className="all"><Link className="mark" to="/blog">Read all articles →</Link></div>
      </section>
      <div className="cta-wrap"><div className="cta"><h2>Ready for your pet’s next visit?</h2><p className="lead dark">Book a check-up in minutes. Our friendly team will take it from there.</p><Button to="/#contact" plain>Book a visit</Button></div></div>
    </>
  );
}

export function Legal({ id, title }) {
  // Everything before the first h2 is the page heading, which is drawn separately.
  const blocks = legal[id].slice(legal[id].findIndex(([t]) => t === 'h2'));
  const sections = blocks.reduce((all, b) => (b[0] === 'h2' ? [...all, [b]] : [...all.slice(0, -1), [...all.at(-1), b]]), []);
  return (
    <section className="page">
      <Back to="/">Back to home</Back>
      <div className="page-heading"><PawWalk /><Eyebrow>LEGAL</Eyebrow><h1>{title}</h1><p className="lead">Last updated: November 30, 2026</p></div>
      <div className="card legal rich">{sections.map((s) => <section key={s[0][1]}><RichText blocks={s} /></section>)}</div>
    </section>
  );
}

export function NotFound() {
  return (
    <section className="page lost">
      <PawWalk />
      <img src="/lost-dog.svg" alt="A puzzled cartoon puppy" />
      <span className="error">Error 404</span>
      <h1>Oops! This pup got lost.</h1>
      <p className="lead">The page you’re looking for has wandered off. Let’s sniff our way back home.</p>
      <div className="buttons"><Button to="/">Back to homepage</Button><Button to="/blog" plain>Read pet care tips</Button></div>
    </section>
  );
}
