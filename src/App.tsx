import {
  ArrowRight,
  BadgeCheck,
  CalendarClock,
  Download,
  Eye,
  Handshake,
  Landmark,
  Mail,
  MapPin,
  Menu,
  Phone,
  ShieldCheck,
  TrendingUp,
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
  copy,
  footerPhotos,
  nav,
  photos,
  sampleSchemes,
  stepPhotos,
  steps,
  stories,
  type Lang,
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

export default function App() {
  const [menu, setMenu] = useState(false);
  const [lang, setLang] = useState<Lang>('en');
  const [hero, setHero] = useState(0);
  const t = copy[lang];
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
    <div className="site" lang={lang === 'ta' ? 'ta' : 'en'}>
      <div className="orb orb-a" aria-hidden="true" />
      <div className="orb orb-b" aria-hidden="true" />

      <div className="topbar">
        <div className="bar-inner">
          <div className="topbar-left">
            <a href={`tel:+91${company.phone}`}>
              <Phone size={14} /> {company.phoneDisplay}
            </a>
            <a href={`mailto:${company.email}`}>
              <Mail size={14} /> {company.email}
            </a>
            <span>
              <MapPin size={14} /> {company.city}
            </span>
          </div>
          <div className="topbar-right">
            <a href={APP_LOGIN_URL}>{t.memberLogin}</a>
            <div className="lang-toggle" role="group" aria-label="Language">
              <button type="button" className={lang === 'en' ? 'is-on' : ''} onClick={() => setLang('en')}>
                English
              </button>
              <button type="button" className={lang === 'ta' ? 'is-on' : ''} onClick={() => setLang('ta')}>
                தமிழ்
              </button>
            </div>
          </div>
        </div>
      </div>

      <header className="nav">
        <div className="bar-inner nav-inner">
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
              <em>PVT LTD</em>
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
                {item[lang]}
              </a>
            ))}
          </nav>
          <div className="nav-cta">
            <button className="btn gold" type="button" onClick={() => startJoin()}>
              {t.joinNow}
            </button>
            <button className="burger" type="button" aria-label="Menu" onClick={() => setMenu((o) => !o)}>
              {menu ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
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
            <Sparkles size={14} /> {company.legal}
          </p>
          <h1>
            <span className="line">{t.heroTitle}</span>
          </h1>
          <p className="lead fade-later">{t.heroLead}</p>
        </div>
        <div className={`hero-slide${hero === 1 ? ' is-on' : ''}`}>
          <p className="kicker pop-in">
            <ShieldCheck size={14} /> {company.tagline}
          </p>
          <h1>
            <span className="line">{t.heroTitle2}</span>
          </h1>
          <p className="lead fade-later">{t.heroLead2}</p>
        </div>
        <div className="hero-actions fade-later">
          <button className="btn gold lg shine" type="button" onClick={() => go('schemes')}>
            {t.viewGroups} <ArrowRight className="nudge" size={18} />
          </button>
          <button className="btn light lg" type="button" onClick={() => go('how')}>
            {t.howWorks}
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
            <span className="cs-pill">SAI CHIT FUNDS</span>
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
            {[...t.trustPills, company.tagline].map((item) => (
              <span key={item}>{item}</span>
            ))}
            {[...t.trustPills, company.tagline].map((item) => (
              <span key={`${item}-b`}>{item}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="stats trust-pills">
        {t.trustPills.map((item) => (
          <Reveal key={item}>
            <strong>
              <BadgeCheck size={22} />
            </strong>
            <span>{item}</span>
          </Reveal>
        ))}
      </section>

      <section className="split" id="about">
        <Reveal>
          <p className="kicker">{t.aboutKicker}</p>
          <h2>{t.aboutTitle}</h2>
          <p className="brand-line">{company.tagline}</p>
          {t.aboutBody.map((para) => (
            <p key={para.slice(0, 40)}>{para}</p>
          ))}
          <h3 className="subhead">{t.commitmentTitle}</h3>
          <ul className="checks">
            {t.commitment.map((item) => (
              <li key={item}>
                <BadgeCheck size={18} /> {item}
              </li>
            ))}
          </ul>
          <h3 className="subhead">{t.philosophyTitle}</h3>
          <p className="promise">“{company.philosophy}”</p>
        </Reveal>
        <Reveal className="delay">
          <figure className="photo-frame">
            <img src={photos.auction} alt="Members at a chit auction" />
          </figure>
          <div className="panel float">
            <Landmark size={28} />
            <h3>{t.whyTitle}</h3>
            <ul className="checks">
              {t.why.map((item) => (
                <li key={item}>
                  <BadgeCheck size={16} /> {item}
                </li>
              ))}
            </ul>
            <p>{t.whyGrow}</p>
          </div>
        </Reveal>
      </section>

      <section className="band vision-band" id="vision">
        <Reveal>
          <p className="kicker">{t.visionKicker}</p>
          <h2>{t.visionShort}</h2>
          <p className="lead">{t.vision}</p>
        </Reveal>
        <Reveal>
          <p className="kicker">{t.missionKicker}</p>
        </Reveal>
        <div className="cards">
          {t.mission.map((item, index) => (
            <Reveal key={item.title} className={`d${index}`}>
              <article>
                <h3>
                  {index + 1}. {item.title}
                </h3>
                <p>{item.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <p className="kicker">{t.valuesKicker}</p>
        </Reveal>
        <div className="values-grid">
          {t.values.map((item, index) => {
            const Icon = [Handshake, Eye, ShieldCheck, TrendingUp][index] ?? Handshake;
            return (
              <Reveal key={item.title} className={`d${index}`}>
                <article className="value-card">
                  <span className="value-icon">
                    <Icon size={36} strokeWidth={1.75} />
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="band" id="schemes">
        <Reveal>
          <h2>{t.schemesKicker}</h2>
          <p className="lead">{t.schemesLead}</p>
        </Reveal>
        <div className="scheme-grid sample-schemes">
          {sampleSchemes.map((item) => (
            <article key={item.value} className="scheme sample-scheme">
              <h3>{item.value}</h3>
              <p>
                {item.members} members · {item.months} months
              </p>
              <p>
                <b>{item.monthly}</b> / month
              </p>
              <button type="button" className="btn gold" onClick={() => startJoin()}>
                {t.enquire}
              </button>
            </article>
          ))}
          <article className="scheme sample-scheme">
            <h3>{t.customScheme}</h3>
            <p>{t.customSchemeText}</p>
            <button type="button" className="btn gold" onClick={() => startJoin()}>
              {t.enquire}
            </button>
          </article>
        </div>
        <Reveal>
          <h2>{t.liveGroupsTitle}</h2>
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
            <p className="lead">{t.liveGroupsEmpty}</p>
          )}
        </div>
      </section>

      <section id="how">
        <Reveal>
          <p className="kicker">{t.howKicker}</p>
          <h2>{t.howTitle}</h2>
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
          <p className="kicker">{t.whyTitle}</p>
          <h2>{t.whyGrow}</h2>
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
          <p className="kicker">{t.appKicker}</p>
          <h2>{t.appTitle}</h2>
          <p>{t.appLead}</p>
          <div className="hero-actions">
            <a className="btn gold lg" href={APP_LOGIN_URL}>
              <Download size={18} /> {t.appCta}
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

      <section className="band" id="notices">
        <Reveal>
          <p className="kicker">{t.noticesKicker}</p>
          <h2>{t.noticesTitle}</h2>
          <p className="lead">{t.noticesBody}</p>
        </Reveal>
      </section>

      <section className="contact" id="join">
        <Reveal>
          <p className="kicker">{t.contactKicker}</p>
          <h2>{t.contactTitle}</h2>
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
            <p className="thanks">{t.thanks}</p>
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
            <p>{t.footerLine}</p>
            <p>
              {t.contactOffice}: {company.address}
            </p>
            <p>
              {company.phoneDisplay} · {company.email}
            </p>
            <div className="foot-links">
              <a href="#schemes" onClick={(e) => (e.preventDefault(), go('schemes'))}>
                {nav[2][lang]}
              </a>
              <a href="#about" onClick={(e) => (e.preventDefault(), go('about'))}>
                {nav[1][lang]}
              </a>
              <a href="#app" onClick={(e) => (e.preventDefault(), go('app'))}>
                {nav[3][lang]}
              </a>
              <a href={APP_LOGIN_URL}>{t.memberLogin}</a>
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
