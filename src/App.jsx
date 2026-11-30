import { useEffect, useState } from 'react';
import { motion, MotionConfig } from 'framer-motion';
import { ArrowUpRight, ArrowRight, Copy, Check, Mail, MapPin, GraduationCap, Menu, X, Award, ImagePlus } from 'lucide-react';
import Waves from './component/Waves';
import ArchDiagram from './components/ArchDiagram';
import {
  profile, nav, heroChips, strengths, stack, process, projects, journey, beyond, certificates,
} from './data/profile';

// Brand icons (lucide-react no longer ships brand logos).
const GithubIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
  </svg>
);
const LinkedinIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
  </svg>
);

const ease = [0.2, 0.7, 0.2, 1];
const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.6, ease },
};

function useLocalTime(timeZone) {
  const [time, setTime] = useState('');
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat('en-GB', { timeZone, hour: '2-digit', minute: '2-digit' });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 15000);
    return () => clearInterval(id);
  }, [timeZone]);
  return time;
}

function useCopyEmail(email) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };
  return [copied, copy];
}

function SectionHead({ eyebrow, title, accent, intro }) {
  return (
    <motion.header className="section-head" {...reveal}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="h2">
        {title} {accent && <em className="serif">{accent}</em>}
      </h2>
      {intro && <p className="lead">{intro}</p>}
    </motion.header>
  );
}

export default function App() {
  const time = useLocalTime(profile.timeZone);
  const [copied, copyEmail] = useCopyEmail(profile.email);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip" href="#main">Skip to content</a>

      {/* ---------- Ambient background ---------- */}
      <div className="bg" aria-hidden="true">
        <div className="bg__glow bg__glow--a" />
        <div className="bg__glow bg__glow--b" />
        <div className="bg__grid" />
        <div className="bg__noise" />
      </div>

      {/* ---------- Navigation ---------- */}
      <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
        <div className="container nav__inner">
          <a href="#top" className="logo" aria-label="Home">
            shortName: 'ibrahim',
          </a>
          <nav className={`nav__links ${menuOpen ? 'is-open' : ''}`} aria-label="Primary">
            {nav.map((n) => (
              <a key={n.href} href={n.href} onClick={() => setMenuOpen(false)}>{n.label}</a>
            ))}
          </nav>
          <div className="nav__right">
            <span className="clock mono" title="Local time in Kuala Lumpur">
              <span className="pulse" /> KL {time}
            </span>
            <a href="#contact" className="btn btn--sm btn--light">Let&apos;s talk</a>
            <button
              className="nav__toggle"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      <main id="main">
        {/* ---------- Hero ---------- */}
        <section id="top" className="hero">
          <div className="hero__waves" aria-hidden="true">
            <Waves
              lineColor="#8FB4FF"
              opacity={0.32}
              spacing={16}
              amplitude={28}
              speed={0.4}
              rotation={-10}
              mouseRadius={220}
              clickRipple={false}
            />
          </div>

          <div className="container hero__grid">
            <div className="hero__copy">
              <motion.p className="status" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                <span className="status__dot" /> {profile.status}
              </motion.p>

              <motion.h1
                className="h1"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.05, ease }}
              >
                I build full-stack systems that <em className="serif grad">hold up</em> in the real world.
              </motion.h1>

              <motion.p
                className="hero__lead"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.15, ease }}
              >
                I&apos;m Ibrahim — a Software Engineering student at {profile.school}, focused on full-stack development,
                system design and quality. I build backends that hold up under real-world edge cases, and I test them based on ISO/IEC 25010 method.
              </motion.p>

              <motion.div
                className="hero__cta"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.25, ease }}
              >
                <a href="#work" className="btn btn--primary">
                  View case studies <ArrowRight size={16} />
                </a>
                <button className="btn btn--ghost" onClick={copyEmail}>
                  {copied ? <Check size={16} /> : <Copy size={16} />}
                  {copied ? 'Email copied' : 'Copy email'}
                </button>
              </motion.div>

              <motion.ul className="hero__meta" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
                <li><MapPin size={14} /> {profile.location}</li>
                <li><GraduationCap size={14} /> {profile.school}</li>
                <li><a href={profile.github} target="_blank" rel="noopener noreferrer"><GithubIcon size={14} /> GitHub</a></li>
                <li><a href={profile.linkedin} target="_blank" rel="noopener noreferrer"><LinkedinIcon size={14} /> LinkedIn</a></li>
              </motion.ul>
            </div>

            <motion.div
              className="portrait"
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease }}
            >
              <div className="portrait__glow" aria-hidden="true" />
              <div className="portrait__card">
                <div className="portrait__bar mono">
                  <span><span className="dot" /> profile.tsx</span>
                  <span>v2026</span>
                </div>
                <div className="portrait__photo">
                  <img src={profile.photo} alt={`Portrait of ${profile.name}`} width="420" height="520" />
                </div>
                <div className="portrait__foot">
                  <div>
                    <p className="portrait__name">{profile.name}</p>
                    <p className="portrait__role mono">{profile.role}</p>
                  </div>
                  <span className="portrait__badge mono">QA ✓</span>
                </div>
              </div>
              {heroChips.map((chip, i) => (
                <motion.span
                  key={chip}
                  className={`float-chip float-chip--${i + 1} mono`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + i * 0.12 }}
                >
                  {chip}
                </motion.span>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ---------- About / strengths ---------- */}
        <section id="about" className="section">
          <div className="container">
            <SectionHead
              eyebrow="About"
              title="A developer who builds"
              accent="and tests."
              intro="I build backends that hold up under real-world edge cases — concurrent requests, retried payments, bad input — and I write the tests that prove it."
            />
            <div className="bento">
              {strengths.map((s, i) => (
                <motion.article key={s.title} className="card" {...reveal} transition={{ ...reveal.transition, delay: i * 0.06 }}>
                  <span className="card__num mono">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="h3">{s.title}</h3>
                  <p className="muted">{s.body}</p>
                </motion.article>
              ))}

              <motion.article className="card card--wide" {...reveal}>
                <h3 className="h3">Toolkit</h3>
                <div className="stack">
                  {stack.map((g) => (
                    <div key={g.group} className="stack__group">
                      <p className="stack__label mono">{g.group}</p>
                      <div className="tags">
                        {g.items.map((t) => <span key={t} className="tag">{t}</span>)}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.article>

              <motion.article className="card card--accent" {...reveal}>
                <p className="eyebrow">{beyond.title}</p>
                <p className="card__quote">{beyond.body}</p>
                <p className="muted mono small">{profile.hometown} → Global*</p>
              </motion.article>
            </div>
          </div>
        </section>

        {/* ---------- Work / case studies ---------- */}
        <section id="work" className="section">
          <div className="container">
            <SectionHead
              eyebrow="Selected work"
              title="Case studies,"
              accent="from blueprint to build."
              intro="Three systems I built end-to-end — the problem, my role, how it’s structured, and what it achieved."
            />
            <div className="cases">
              {projects.map((p) => (
                <motion.article key={p.id} className="case" {...reveal}>
                  <div className="case__body">
                    <div className="case__top mono">
                      <span className="case__num">{p.num}</span>
                      <span>{p.category}</span>
                    </div>
                    <h3 className="h3 case__title">{p.title}</h3>
                    <p className="case__summary">{p.summary}</p>
                    <dl className="case__facts">
                      <div><dt>Problem</dt><dd>{p.problem}</dd></div>
                      <div><dt>My role</dt><dd>{p.role}</dd></div>
                    </dl>
                    <ul className="case__outcomes">
                      {p.outcomes.map((o) => <li key={o}><Check size={14} /> {o}</li>)}
                    </ul>
                    <div className="tags">
                      {p.tech.map((t) => <span key={t} className="tag">{t}</span>)}
                    </div>
                  </div>
                  <ArchDiagram flow={p.flow} title={p.title} />
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- Approach ---------- */}
        <section id="approach" className="section">
          <div className="container">
            <SectionHead eyebrow="How I work" title="A simple process," accent="applied with rigor." />
            <ol className="process">
              {process.map((s, i) => (
                <motion.li key={s.step} className="process__item" {...reveal} transition={{ ...reveal.transition, delay: i * 0.08 }}>
                  <span className="process__step mono">{s.step}</span>
                  <h3 className="h3">{s.title}</h3>
                  <p className="muted">{s.body}</p>
                </motion.li>
              ))}
            </ol>
          </div>
        </section>

        {/* ---------- Journey ---------- */}
        <section id="journey" className="section">
          <div className="container journey">
            <SectionHead
              eyebrow="Journey"
              title="Education &"
              accent="achievements."
              intro={profile.motto}
            />
            <ol className="timeline">
              {journey.map((j) => (
                <motion.li key={j.title} className={`timeline__item ${j.upcoming ? 'is-upcoming' : ''}`} {...reveal}>
                  <span className="timeline__when mono">{j.when}</span>
                  <div>
                    <h3 className="h3">{j.title}</h3>
                    <p className="timeline__org mono">{j.org}</p>
                    <p className="muted">{j.body}</p>
                  </div>
                </motion.li>
              ))}
            </ol>
          </div>
        </section>

        {/* ---------- Certificates ---------- */}
        <section id="certificates" className="section">
          <div className="container">
            <SectionHead
              eyebrow="Certificates"
              title="Credentials,"
              accent="earned along the way."
              intro="Certifications and awards that back up the work."
            />
            <div className="certs">
              {certificates.map((c, i) => {
                const filled = Boolean(c.image || c.title);
                const Frame = c.link ? 'a' : 'div';
                return (
                  <motion.article
                    key={i}
                    className={`cert ${filled ? '' : 'cert--empty'}`}
                    {...reveal}
                    transition={{ ...reveal.transition, delay: i * 0.06 }}
                  >
                    <Frame
                      className="cert__media"
                      {...(c.link ? { href: c.link, target: '_blank', rel: 'noopener noreferrer' } : {})}
                    >
                      {c.image ? (
                        <img src={c.image} alt={c.title || 'Certificate'} loading="lazy" />
                      ) : (
                        <span className="cert__placeholder">
                          <ImagePlus size={26} strokeWidth={1.5} />
                          <span className="mono">Certificate image</span>
                        </span>
                      )}
                    </Frame>
                    <div className="cert__body">
                      <span className="cert__icon"><Award size={16} /></span>
                      <div>
                        <h3 className="h3 cert__title">{c.title || 'Certificate title'}</h3>
                        <p className="cert__meta mono">
                          {c.issuer || 'Issuer'} · {c.date || 'Coming soon'}
                        </p>
                      </div>
                      {c.link && (
                        <a className="cert__link" href={c.link} target="_blank" rel="noopener noreferrer" aria-label={`Verify ${c.title}`}>
                          <ArrowUpRight size={16} />
                        </a>
                      )}
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </section>

        {/* ---------- Contact ---------- */}
        <section id="contact" className="section">
          <div className="container">
            <motion.div className="contact" {...reveal}>
              <p className="eyebrow">Contact</p>
              <h2 className="h2 contact__title">
                Looking for a <em className="serif grad">full-stack intern?</em>
              </h2>
              <p className="lead">
                I&apos;m looking for a 2027 Full-Stack internship.
                The fastest way to reach me is email, or connect with me on LinkedIn.
              </p>
              <div className="hero__cta">
                <a className="btn btn--primary" href={`mailto:${profile.email}`}>
                  <Mail size={16} /> {profile.email}
                </a>
                <button className="btn btn--ghost" onClick={copyEmail}>
                  {copied ? <Check size={16} /> : <Copy size={16} />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
                <a className="btn btn--ghost" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                  <LinkedinIcon size={16} /> LinkedIn
                </a>
                <a className="btn btn--ghost" href={profile.github} target="_blank" rel="noopener noreferrer">
                  <GithubIcon size={16} /> GitHub
                </a>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer__inner mono">
          <span>© 2026 {profile.name}</span>
          <span>
            <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
            {' · '}
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </span>
          <span>{profile.location} · {time}</span>
          <a href="#top">Back to top <ArrowUpRight size={14} /></a>
        </div>
      </footer>
    </MotionConfig>
  );
}
