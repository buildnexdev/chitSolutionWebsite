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
import GroupModal from './GroupModal';
import JoinForm from './JoinForm';
import {
  APP_LOGIN_URL,
  COMPANY_LOGO,
  advantages,
  company,
  footerPhotos,
  nav,
  photos,
  stepPhotos,
  stats,
  steps,
  stories,
} from './content';
import {
  fetchPublicBranches,
  fetchPublicChitGroups,
  submitWebsiteEnquiry,
  type PublicBranch,
  type PublicChitGroup,
} from './publicApi';

const inr = (value: number) =>
  `₹${value.toLocaleString('en-IN', { maximumFractionDigits: 0 })}`;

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
  const [hero, setHero] = useState(0);
  const [liveGroups, setLiveGroups] = useState<PublicChitGroup[]>([]);
  const [branches, setBranches] = useState<PublicBranch[]>([]);
  const [openGroup, setOpenGroup] = useState<PublicChitGroup | null>(null);
  const [joinGroupId, setJoinGroupId] = useState<number | ''>('');
  const [joinOpen, setJoinOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [joinError, setJoinError] = useState<string | null>(null);
  const [joinBusy, setJoinBusy] = useState(false);
  const [memberName, setMemberName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [location, setLocation] = useState('');
  const [groupId, setGroupId] = useState<number | ''>('');
  const [chitAmount, setChitAmount] = useState('');

  useEffect(() => {
    const timer = window.setInterval(() => setHero((i) => (i + 1) % 2), 6500);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    void fetchPublicChitGroups()
      .then(setLiveGroups)
      .catch(() => setLiveGroups([]));
    void fetchPublicBranches()
      .then(setBranches)
      .catch(() => setBranches([]));
  }, []);

  const go = (id: string) => {
    setMenu(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const startJoin = (group?: PublicChitGroup) => {
    setOpenGroup(null);
    setJoinGroupId(group?.groupId ?? '');
    setJoinOpen(true);
  };

  const selectedGroup = liveGroups.find((item) => item.groupId === groupId) ?? null;

  const onContact = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setJoinError(null);
    setJoinBusy(true);
    try {
      await submitWebsiteEnquiry({
        memberName: memberName.trim(),
        fatherName: '',
        mobileNumber: mobileNumber.replace(/\D/g, ''),
        location: location.trim(),
        address: '',
        email: '',
        groupId: typeof groupId === 'number' ? groupId : null,
        groupName: selectedGroup?.groupName ?? '',
        branchId: selectedGroup?.branchId ?? null,
        branchName: selectedGroup?.branchName ?? '',
        chitAmount: Number(chitAmount) || selectedGroup?.totalChitValue || 0,
      });
      setSent(true);
    } catch (err) {
      setJoinError(err instanceof Error ? err.message : 'Unable to submit enquiry.');
    } finally {
      setJoinBusy(false);
    }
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
                if (item.id === 'join') {
                  startJoin();
                  return;
                }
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
        <button className="btn gold" type="button" onClick={() => startJoin()}>
          Join now
        </button>
        <button className="burger" type="button" aria-label="Menu" onClick={() => setMenu((o) => !o)}>
          {menu ? <X size={20} /> : <Menu size={20} />}
        </button>
      </header>

      <section className="hero" id="home">
        <img className="hero-photo" src={photos.hero} alt="Families saving together through chit funds" />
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
            View groups <ArrowRight className="nudge" size={18} />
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
        <div className="chit-scene">
          <img className="scene-photo" src={photos.coins} alt="Indian rupees and chit savings" />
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
          <figure className="photo-frame">
            <img src={photos.auction} alt="Members at a chit auction" />
          </figure>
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
          <p className="kicker">Chit groups</p>
          <h2>Groups open to join</h2>
          <p className="lead">
            These are the same groups from Chit Solution. Member count is live from enrolment.
          </p>
        </Reveal>
        <div className="scheme-grid">
          {liveGroups.length > 0 ? (
            liveGroups.map((item, index) => (
              <Reveal key={item.groupId} className={`d${index}`}>
                <article className="scheme">
                  <img
                    className="scheme-photo"
                    src={index % 2 === 0 ? photos.coins : photos.branch}
                    alt=""
                  />
                  <p className="scheme-term">{item.chitType || 'Group'}</p>
                  <h3>{item.groupName}</h3>
                  <ul>
                    <li>
                      Chit amount <b>{inr(item.totalChitValue)}</b>
                    </li>
                    <li>
                      Monthly <b>{inr(item.monthlySubscriptionAmount)}</b>
                    </li>
                    <li>
                      Members{' '}
                      <b>
                        {item.enrolledMembers} / {item.numberOfMembers}
                      </b>
                    </li>
                    {item.location ? (
                      <li>
                        Location <b>{item.location}</b>
                      </li>
                    ) : null}
                  </ul>
                  <div className="scheme-actions">
                    <button type="button" className="btn light" onClick={() => setOpenGroup(item)}>
                      Members
                    </button>
                    <button type="button" className="btn gold" onClick={() => startJoin(item)}>
                      Join now
                    </button>
                  </div>
                </article>
              </Reveal>
            ))
          ) : (
            <p className="lead">
              No groups are listed yet. In staff Chit Group, turn Website On for a group — it
              appears here with the same name, amount, and member count.
            </p>
          )}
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
                <img className="step-photo" src={stepPhotos[index] ?? photos.coins} alt="" />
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
          <img className="app-photo" src={photos.app} alt="Member checking chit dues on the phone" />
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

      <section className="contact" id="join">
        <Reveal>
          <p className="kicker">Contact</p>
          <h2>Share your details. We will call you about the group.</h2>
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
            <form onSubmit={(event) => void onContact(event)}>
              <label>
                Name
                <input
                  name="name"
                  required
                  autoComplete="name"
                  value={memberName}
                  onChange={(event) => setMemberName(event.target.value)}
                />
              </label>
              <label>
                Mobile
                <input
                  name="phone"
                  required
                  inputMode="tel"
                  autoComplete="tel"
                  maxLength={10}
                  value={mobileNumber}
                  onChange={(event) => setMobileNumber(event.target.value.replace(/\D/g, '').slice(0, 10))}
                />
              </label>
              <label>
                Location
                <input
                  name="location"
                  required
                  value={location}
                  onChange={(event) => setLocation(event.target.value)}
                  placeholder="City / area"
                />
              </label>
              <label>
                Group name
                <select
                  name="group"
                  required={liveGroups.length > 0}
                  value={groupId === '' ? '' : String(groupId)}
                  onChange={(event) => {
                    const nextId = event.target.value ? Number(event.target.value) : '';
                    setGroupId(nextId);
                    const next = liveGroups.find((item) => item.groupId === nextId);
                    if (next) setChitAmount(next.totalChitValue ? String(next.totalChitValue) : '');
                  }}
                >
                  <option value="" disabled>
                    Select a group
                  </option>
                  {liveGroups.map((item) => (
                    <option key={item.groupId} value={item.groupId}>
                      {item.groupName}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Chit amount
                <input
                  name="chitAmount"
                  required
                  inputMode="decimal"
                  value={chitAmount}
                  onChange={(event) => setChitAmount(event.target.value)}
                />
              </label>
              {joinError ? <p className="join-error">{joinError}</p> : null}
              <button className="btn gold lg" type="submit" disabled={joinBusy}>
                {joinBusy ? 'Sending…' : 'Send'}
              </button>
            </form>
          )}
        </Reveal>
      </section>

      {openGroup ? (
        <GroupModal
          group={openGroup}
          onClose={() => setOpenGroup(null)}
          onJoin={(group) => startJoin(group)}
        />
      ) : null}
      {joinOpen ? (
        <div className="modal-back" role="dialog" aria-modal="true" aria-labelledby="join-modal-title">
          <div className="modal-card">
            <header className="modal-head">
              <div>
                <p className="kicker">Enrolment</p>
                <h3 id="join-modal-title">Join now</h3>
              </div>
              <button type="button" className="modal-x" aria-label="Close" onClick={() => setJoinOpen(false)}>
                <X size={18} />
              </button>
            </header>
            <JoinForm groups={liveGroups} branches={branches} initialGroupId={joinGroupId} />
          </div>
        </div>
      ) : null}

      <footer className="foot">
        <img className="foot-bg" src={photos.auction} alt="" />
        <div className="foot-grid">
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
            <div className="foot-links">
              <a href="#schemes" onClick={(e) => (e.preventDefault(), go('schemes'))}>
                Schemes
              </a>
              <a href="#how" onClick={(e) => (e.preventDefault(), go('how'))}>
                How it works
              </a>
              <a href="#app" onClick={(e) => (e.preventDefault(), go('app'))}>
                Member app
              </a>
              <a href={APP_LOGIN_URL}>Staff login</a>
            </div>
          </div>
          <div className="foot-gallery" aria-hidden="true">
            {footerPhotos.map((src, index) => (
              <figure key={src} className={`fg-card fg-${index}`}>
                <img src={src} alt="" />
              </figure>
            ))}
          </div>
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
