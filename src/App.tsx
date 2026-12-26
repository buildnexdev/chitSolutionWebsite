import {
  ArrowRight,
  BadgeCheck,
  CalendarClock,
  Download,
  Landmark,
  Mail,
  MapPin,
  Menu,
  Phone,
  ShieldCheck,
  Smartphone,
  Sparkles,
  UserRound,
  X,
} from 'lucide-react';
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import {
  APP_LOGIN_URL,
  COMPANY_LOGO,
  advantages,
  company,
  nav,
  schemes,
  stats,
  steps,
  stories,
} from './content';

function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setOn(true);
          io.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={`reveal${on ? ' is-in' : ''}${className ? ` ${className}` : ''}`}>
      {children}
    </div>
  );
}

function CountUp({ to, suffix }: { to: number; suffix: string }) {
  const [n, setN] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting || started.current) return;
      started.current = true;
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / 1200);
        const eased = 1 - (1 - t) ** 3;
        setN(Math.round(to * eased));
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => io.disconnect();
  }, [to]);

  return (
    <span ref={ref}>
      {n.toLocaleString('en-IN')}
      {suffix}
    </span>
  );
}

export default function App() {
  const [menu, setMenu] = useState(false);
  const [sent, setSent] = useState(false);
  const [hero, setHero] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => setHero((i) => (i + 1) % 2), 6500);
    return () => window.clearInterval(timer);
  }, []);

  const go = (id: string) => {
    setMenu(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const onContact = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent(true);
  };

  return (
    <div className="site">
      <div className="orb orb-a" aria-hidden="true" />
      <div className="orb orb-b" aria-hidden="true" />

      <header className="nav">
        <a className="logo" href="#home" onClick={(e) => (e.preventDefault(), go('home'))}>
          <img
            className="logo-mark"
            src={COMPANY_LOGO}
            alt=""
            width={44}
            height={44}
            decoding="async"
          />
          <span>
            <strong>{company.name}</strong>
            <em>Chit Funds</em>
          </span>
        </a>
        <nav className={menu ? 'is-open' : ''}>
          {nav.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                go(item.id);
              }}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <a className="btn ghost" href={APP_LOGIN_URL}>
          Staff login
        </a>
        <button className="btn gold" type="button" onClick={() => go('contact')}>
          Join a scheme
        </button>
        <button className="burger" type="button" aria-label="Menu" onClick={() => setMenu((o) => !o)}>
          {menu ? <X size={20} /> : <Menu size={20} />}
        </button>
      </header>

      <section className="hero" id="home">
        <div className="hero-glow" aria-hidden="true" />
        <div className="hero-particles" aria-hidden="true">
          {Array.from({ length: 14 }, (_, i) => (
            <span key={i} className={`dot d-${i}`} />
          ))}
        </div>
        <div className="hero-grid">
        <div className="hero-copy">
        <div className={`hero-slide${hero === 0 ? ' is-on' : ''}`}>
          <p className="kicker pop-in">
            <Sparkles size={14} /> Trusted chit funds
          </p>
          <h1>
            <span className="line">Secure savings.</span>
            <em className="line delay-text"> Guaranteed turns.</em>
          </h1>
          <p className="lead fade-later">
            Flexible 12 and 20 month schemes, transparent auctions, and a member app for dues and
            receipts — built for families and small businesses.
          </p>
        </div>
        <div className={`hero-slide${hero === 1 ? ' is-on' : ''}`}>
          <p className="kicker pop-in">
            <ShieldCheck size={14} /> Daily · Weekly · Monthly
          </p>
          <h1>
            <span className="line">Pay the way you earn.</span>
            <em className="line delay-text"> Collect on time.</em>
          </h1>
          <p className="lead fade-later">
            Join a group that matches your goal — from ₹75,000 to ₹10 lakh — with staff who know
            chit operations, not generic finance talk.
          </p>
        </div>
        <div className="hero-actions fade-later">
          <button className="btn gold lg shine" type="button" onClick={() => go('schemes')}>
            View schemes <ArrowRight className="nudge" size={18} />
          </button>
          <button className="btn light lg" type="button" onClick={() => go('how')}>
            How a chit works
          </button>
        </div>
        <div className="hero-dots" aria-hidden="true">
          <button type="button" className={hero === 0 ? 'is-on' : ''} onClick={() => setHero(0)} />
          <button type="button" className={hero === 1 ? 'is-on' : ''} onClick={() => setHero(1)} />
        </div>
        </div>
        <div className="chit-scene" aria-hidden="true">
          <div className="scene-top">
            <span className="cs-pill">Chit Solution</span>
            <span className="month-pill">Month 8 of 20</span>
          </div>
          <div className="scene-stage">
            <div className="passbook">
              <div className="pass-head">
                <b>CG-0012</b>
                <span>Silver 5 Lakh</span>
              </div>
              <ul>
                <li className="done">
                  Inst 6 <em>Paid</em>
                </li>
                <li className="done">
                  Inst 7 <em>Paid</em>
                </li>
                <li className="live">
                  Inst 8 <em>Auction</em>
                </li>
              </ul>
            </div>
            <div className="lots">
              <article className="slip s-back">
                <span>Ticket 07</span>
                <strong>₹5,000</strong>
              </article>
              <article className="slip s-win">
                <span>Ticket 08</span>
                <strong>₹1,85,000</strong>
                <b className="stamp">PRIZE</b>
              </article>
              <article className="slip s-front">
                <span>Ticket 09</span>
                <strong>₹5,000</strong>
              </article>
            </div>
          </div>
          <div className="rupee-bg" aria-hidden="true">
            <span>₹</span>
            <span>₹</span>
            <span>₹</span>
            <span>₹</span>
            <span>₹</span>
            <span>₹</span>
          </div>
          <p className="scene-cap">Members pay in · fair bid · prize released this month</p>
        </div>
        </div>
        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {['Transparent auctions', 'Daily · Weekly · Monthly', 'Digital receipts', 'Member app', 'On-time payouts', 'Flexible schemes'].map(
              (item) => (
                <span key={item}>{item}</span>
              )
            )}
            {['Transparent auctions', 'Daily · Weekly · Monthly', 'Digital receipts', 'Member app', 'On-time payouts', 'Flexible schemes'].map(
              (item) => (
                <span key={`${item}-b`}>{item}</span>
              )
            )}
          </div>
        </div>
      </section>

      <section className="stats">
        {stats.map((item) => (
          <Reveal key={item.label}>
            <strong>
              <CountUp to={item.value} suffix={item.suffix} />
            </strong>
            <span>{item.label}</span>
          </Reveal>
        ))}
      </section>

      <section className="split" id="about">
        <Reveal>
          <p className="kicker">About us</p>
          <h2>Your progress partner for group savings</h2>
          <p>
            Chit Solution runs registered chit groups with a simple promise: clear instalments, fair
            auctions, and payouts on the date we commit. Members stay informed through the app —
            groups, collections, dues, and receipts — without chasing the branch for paper.
          </p>
          <ul className="checks">
            <li>
              <BadgeCheck size={18} /> Transparent auction process
            </li>
            <li>
              <BadgeCheck size={18} /> Flexible daily, weekly, monthly pay
            </li>
            <li>
              <BadgeCheck size={18} /> Digital receipts in the member app
            </li>
          </ul>
        </Reveal>
        <Reveal className="delay">
          <div className="panel float">
            <Landmark size={28} />
            <h3>Why members stay</h3>
            <p>
              Staff treat every ticket as a household plan. Collections are recorded the same day.
              Prize money is not delayed for “processing”.
            </p>
            <div className="mini-stats">
              <div>
                <b>15+</b>
                <span>Years</span>
              </div>
              <div>
                <b>ISO</b>
                <span>Quality focus</span>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="band" id="schemes">
        <Reveal>
          <p className="kicker">Schemes</p>
          <h2>Plans that fit a real goal</h2>
          <p className="lead">
            Choose duration and value. Contribution, bonus, and monthly figures are shown up front.
          </p>
        </Reveal>
        <div className="scheme-grid">
          {schemes.map((item, index) => (
            <Reveal key={`${item.value}-${item.months}`} className={`d${index}`}>
              <article className={`scheme${item.popular ? ' popular' : ''}`}>
                {item.popular ? <span className="tag">Most joined</span> : null}
                <p className="scheme-term">{item.months} months</p>
                <h3>{item.value}</h3>
                <ul>
                  <li>
                    Contribution <b>{item.contribution}</b>
                  </li>
                  <li>
                    Benefit <b>{item.bonus}</b>
                  </li>
                  <li>
                    About <b>{item.monthly}</b> / month
                  </li>
                </ul>
                <button type="button" className="btn gold" onClick={() => go('contact')}>
                  Join this scheme
                </button>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="how">
        <Reveal>
          <p className="kicker">How it works</p>
          <h2>Four steps. No mystery.</h2>
        </Reveal>
        <div className="steps">
          {steps.map((item, index) => (
            <Reveal key={item.n} className={`d${index}`}>
              <article>
                <span>{item.n}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="band">
        <Reveal>
          <p className="kicker">The advantage</p>
          <h2>Built around how chits actually run</h2>
        </Reveal>
        <div className="cards">
          {advantages.map((item, index) => (
            <Reveal key={item.title} className={`d${index}`}>
              <article>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="app-cta" id="app">
        <Reveal>
          <Smartphone size={36} />
          <h2>The member app, in your pocket</h2>
          <p>
            Sign in with your registered mobile number and password. See groups, collections, dues,
            payment receipts, and your profile. Read only — nothing to fill at the counter.
          </p>
          <div className="hero-actions">
            <a className="btn gold lg" href={APP_LOGIN_URL}>
              <Download size={18} /> Get the app experience
            </a>
          </div>
        </Reveal>
      </section>

      <section>
        <Reveal>
          <p className="kicker">Members</p>
          <h2>What people tell us after a payout</h2>
        </Reveal>
        <div className="quotes">
          {stories.map((item, index) => (
            <Reveal key={item.name} className={`d${index}`}>
              <blockquote>
                <p>“{item.quote}”</p>
                <footer>
                  <strong>{item.name}</strong>
                  <span>{item.place}</span>
                </footer>
              </blockquote>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="contact" id="contact">
        <Reveal>
          <p className="kicker">Join a scheme</p>
          <h2>Tell us your goal. We will suggest a group.</h2>
          <ul className="contact-meta">
            <li>
              <UserRound size={16} /> {company.contactName}
            </li>
            <li>
              <Phone size={16} />
              <a href={`tel:+91${company.phone}`}>{company.phoneDisplay}</a>
            </li>
            <li>
              <Mail size={16} />
              <a href={`mailto:${company.email}`}>{company.email}</a>
            </li>
            <li>
              <MapPin size={16} /> {company.address}
            </li>
            <li>
              <CalendarClock size={16} /> {company.hours}
            </li>
          </ul>
        </Reveal>
        <Reveal className="delay">
          {sent ? (
            <p className="thanks">Thank you. A counsellor will call you on the number you shared.</p>
          ) : (
            <form onSubmit={onContact}>
              <label>
                Name
                <input name="name" required autoComplete="name" />
              </label>
              <label>
                Mobile
                <input name="phone" required inputMode="tel" autoComplete="tel" />
              </label>
              <label>
                Scheme interest
                <select name="scheme" defaultValue="">
                  <option value="" disabled>
                    Select a plan
                  </option>
                  {schemes.map((item) => (
                    <option key={`${item.months}-${item.value}`} value={item.value}>
                      {item.months} months · {item.value}
                    </option>
                  ))}
                </select>
              </label>
              <label className="wide">
                Message
                <textarea name="message" rows={4} placeholder="When do you want to start?" />
              </label>
              <button className="btn gold lg" type="submit">
                Request a callback
              </button>
            </form>
          )}
        </Reveal>
      </section>

      <footer className="foot">
        <div className="foot-brand">
          <img
            className="foot-logo"
            src={COMPANY_LOGO}
            alt={company.name}
            width={180}
            height={180}
            decoding="async"
          />
          <p>Group savings with a clear book. Member app for dues and receipts.</p>
        </div>
        <div>
          <a href="#schemes">Schemes</a>
          <a href="#how">How it works</a>
          <a href="#app">Member app</a>
          <a href={APP_LOGIN_URL}>Staff login</a>
        </div>
        <p>© {new Date().getFullYear()} {company.legal}. All rights reserved.</p>
        <p className="credit">
          Designed and developed with <span className="heart" aria-hidden="true">♥</span> by{' '}
          <a href="https://www.buildnexdev.in/" target="_blank" rel="noreferrer">
            Buildnex
          </a>
        </p>
      </footer>
    </div>
  );
}
