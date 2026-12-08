import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Check,
  CirclePlay,
  Clock3,
  Droplets,
  EyeOff,
  FileSearch,
  Gauge,
  Inbox,
  Languages,
  Layers3,
  LockKeyhole,
  MessageSquare,
  Route,
  Shield,
  ShieldCheck,
  Sparkles,
  Trash2,
  TreePine,
  Waves,
  Zap,
} from 'lucide-react';
import './LandingPage.css';

const romanComplaint =
  'Gali mein 3 din se gutter overflow ho raha hai aur smell bohat zyada hai.';
const urduComplaint = 'گلی میں 3 دن سے گٹر ابل رہا ہے اور بدبو بہت زیادہ ہے۔';
const englishComplaint =
  'The sewer has been overflowing in the street for 3 days and smells very bad.';

function usePrefersReducedMotion() {
  const [reducedMotion, setReducedMotion] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = (event) => setReducedMotion(event.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  return reducedMotion;
}

function Reveal({ children, className = '', delay = 0 }) {
  const elementRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const element = elementRef.current;
    if (!element || reducedMotion) {
      setVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [reducedMotion]);

  return (
    <div
      className={`cl-reveal${visible ? ' is-visible' : ''}${className ? ` ${className}` : ''}`}
      ref={elementRef}
      style={{ '--reveal-delay': `${delay}s` }}
    >
      {children}
    </div>
  );
}

function PillLink({ children, to, secondary = false, icon: Icon = ArrowRight, ...props }) {
  return (
    <Link
      className={`cl-button${secondary ? ' cl-button--secondary' : ''}`}
      to={to}
      {...props}
    >
      <span>{children}</span>
      <Icon aria-hidden="true" size={17} />
    </Link>
  );
}

function ConfidenceMeter({ value = 91 }) {
  return (
    <div className="cl-confidence">
      <div className="cl-confidence__meta">
        <span>AI-suggested</span>
        <span className="cl-mono">{value}%</span>
      </div>
      <div className="cl-confidence__track" aria-label={`${value}% AI confidence`}>
        <span style={{ '--confidence': `${value}%` }} />
      </div>
    </div>
  );
}

function useDemoCountdown() {
  const [minutesLeft, setMinutesLeft] = useState(4 * 60 + 12);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setMinutesLeft((current) => Math.max(0, current - 1));
    }, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  const hours = Math.floor(minutesLeft / 60);
  const minutes = minutesLeft % 60;
  return `SLA ${String(hours).padStart(2, '0')}h ${String(minutes).padStart(2, '0')}m`;
}

function IntelligenceChart() {
  return (
    <div className="cl-chart">
      <div className="cl-chart__heading">
        <span>Related complaints in this area</span>
        <span className="cl-chart__trend">+8</span>
      </div>
      <svg
        className="cl-chart__svg"
        viewBox="0 0 360 70"
        role="img"
        aria-label="Demo chart showing related complaint activity over time"
      >
        <defs>
          <linearGradient id="cl-chart-fill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#4fd1c5" stopOpacity=".32" />
            <stop offset="100%" stopColor="#4fd1c5" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          className="cl-chart__area"
          d="M0 56 C24 52 28 54 48 45 S78 42 98 48 S132 34 150 38 S186 44 204 29 S238 31 258 25 S292 34 312 19 S342 20 360 8 V70 H0Z"
        />
        <path
          className="cl-chart__line"
          d="M0 56 C24 52 28 54 48 45 S78 42 98 48 S132 34 150 38 S186 44 204 29 S238 31 258 25 S292 34 312 19 S342 20 360 8"
        />
      </svg>
    </div>
  );
}

function ComplaintIntelligenceMock() {
  const [languageView, setLanguageView] = useState('roman');
  const [ready, setReady] = useState(false);
  const [override, setOverride] = useState(false);
  const sla = useDemoCountdown();
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion) {
      setReady(true);
      return undefined;
    }
    const timer = window.setTimeout(() => setReady(true), 500);
    return () => window.clearTimeout(timer);
  }, [reducedMotion]);

  const complaintText = {
    roman: romanComplaint,
    urdu: urduComplaint,
    english: englishComplaint,
  }[languageView];

  return (
    <div className="cl-mock-wrap">
      <div className="cl-mock-halo" aria-hidden="true" />
      <article className={`cl-mock${ready ? ' is-ready' : ' is-loading'}`}>
        <header className="cl-mock__header">
          <span className="cl-mock__inbox">
            <Inbox size={18} aria-hidden="true" />
          </span>
          <div className="cl-mock__identity">
            <strong>Incoming complaint</strong>
            <span className="cl-mono">CL-2026-04817 · Model Town</span>
          </div>
          <span className="cl-live"><i /> Live demo</span>
        </header>

        <div className="cl-mock__body">
          {!ready ? (
            <div className="cl-mock__skeleton" aria-label="Loading demo complaint">
              <span />
              <span />
              <span />
            </div>
          ) : (
            <>
              <section className="cl-mock__original" aria-label="Original complaint">
                <div className="cl-mock__original-head">
                  <span className="cl-language-tag">ROMAN URDU</span>
                  <div className="cl-language-switch" role="group" aria-label="Complaint language">
                    {['roman', 'urdu', 'english'].map((view) => (
                      <button
                        key={view}
                        type="button"
                        aria-pressed={languageView === view}
                        onClick={() => setLanguageView(view)}
                      >
                        {view === 'roman' ? 'Roman' : view === 'urdu' ? 'اردو' : 'English'}
                      </button>
                    ))}
                  </div>
                </div>
                <p className={languageView === 'urdu' ? 'is-urdu' : ''} dir="auto">
                  {complaintText}
                </p>
              </section>

              <div className="cl-mock__fields" aria-label="Extracted complaint details">
                <span>Sewer overflow</span>
                <span>3 days</span>
                <span>Model Town Block C</span>
              </div>

              <section className="cl-recommendation" aria-label="AI recommendation">
                <div className="cl-recommendation__top">
                  <div className="cl-recommendation__department">
                    <span className="cl-urgency">High</span>
                    <div>
                      <span className="cl-recommendation__label">Recommended department</span>
                      <strong>Municipal Sewerage Department</strong>
                    </div>
                  </div>
                  <button
                    className={`cl-override${override ? ' is-active' : ''}`}
                    type="button"
                    aria-pressed={override}
                    onClick={() => setOverride((current) => !current)}
                  >
                    {override ? 'Override noted' : 'Override'}
                  </button>
                </div>
                <ConfidenceMeter />
                <p className="cl-recommendation__reason">
                  Possible public-health risk from a prolonged issue.
                  {override ? ' Human review can change this recommendation.' : ''}
                </p>
              </section>

              <div className="cl-mock__bottom">
                <span className="cl-sla"><Clock3 size={15} aria-hidden="true" />{sla}</span>
                <span className="cl-demo-note">Illustrative demo data</span>
              </div>
              <IntelligenceChart />
            </>
          )}
        </div>
      </article>
      <div className="cl-floating-id" aria-label="Example complaint routed to Sewerage Department">
        <div><span className="cl-floating-id__mark">C</span><span>CivicLens AI</span></div>
        <strong className="cl-mono">CL-2026-04817</strong>
        <span className="cl-floating-id__routed"><i /> ROUTED · Sewerage Dept</span>
      </div>
    </div>
  );
}

function HeroSection() {
  return (
    <section className="cl-hero cl-grain">
      <div className="cl-container cl-hero__grid">
        <Reveal className="cl-hero__copy">
          <span className="cl-new-pill"><b>NEW</b> Understands Urdu, Roman Urdu and English</span>
          <h1>
            Citizen complaints,
            <br />
            understood in
            <br />
            any <span>language.</span>
          </h1>
          <p className="cl-hero__lead">
            CivicLens AI reads informal, multilingual complaints, extracts what matters,
            recommends urgency and the right department, groups related issues and keeps every
            decision accountable.
          </p>
          <div className="cl-hero__actions">
            <PillLink to="/citizen/complaints/new">Submit a Complaint</PillLink>
            <PillLink to="/how-it-works" secondary icon={CirclePlay}>
              See how it works
            </PillLink>
          </div>
          <ul className="cl-trust-row">
            <li><Languages size={17} /> English, اردو, Roman Urdu</li>
            <li><ShieldCheck size={17} /> Human-in-the-loop AI</li>
            <li className="cl-trust-row__desktop"><BadgeCheck size={17} /> Every AI decision audited</li>
          </ul>
        </Reveal>
        <Reveal className="cl-hero__visual" delay={0.08}>
          <ComplaintIntelligenceMock />
        </Reveal>
      </div>
    </section>
  );
}

const serviceAreas = [
  { icon: Trash2, label: 'Sanitation and Waste' },
  { icon: Waves, label: 'Sewerage and Drainage' },
  { icon: Droplets, label: 'Water Supply' },
  { icon: Zap, label: 'Electricity and Street Lighting' },
  { icon: Route, label: 'Roads and Traffic' },
  { icon: TreePine, label: 'Parks and Public Safety', className: 'cl-service-chip--last' },
];

function ServiceAreasStrip() {
  return (
    <section className="cl-service-strip" aria-label="Civic service areas">
      <div className="cl-container">
        <div className="cl-service-strip__rule" />
        <p>Built for everyday civic services</p>
        <ul>
          {serviceAreas.map(({ icon: Icon, label, className = '' }) => (
            <li className={className} key={label}>
              <Icon size={19} strokeWidth={1.8} aria-hidden="true" />
              <span>{label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function FeatureHeading({ eyebrow, title, children }) {
  return (
    <div className="cl-section-heading">
      <p className="cl-eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      <p>{children}</p>
    </div>
  );
}

function FeatureBento() {
  return (
    <section className="cl-section cl-container" id="features">
      <Reveal>
        <FeatureHeading eyebrow="More than a complaint box" title="From a messy message to a resolved case.">
          A clearer workflow for understanding, routing and reviewing the issues people report.
        </FeatureHeading>
      </Reveal>
      <div className="cl-bento">
        <Reveal className="cl-feature-card cl-feature-card--wide">
          <div className="cl-feature-card__heading">
            <span className="cl-icon-tile"><Languages size={23} /></span>
            <div>
              <h3>Understands how citizens actually write</h3>
              <p>Informal language becomes structured information for review.</p>
            </div>
          </div>
          <div className="cl-language-flow">
            <blockquote dir="auto">{romanComplaint}</blockquote>
            <ArrowRight className="cl-language-flow__arrow" size={23} aria-hidden="true" />
            <dl>
              <div><dt>Language</dt><dd>Roman Urdu</dd></div>
              <div><dt>Category</dt><dd>Sewerage</dd></div>
              <div><dt>Issue</dt><dd>Sewer overflow</dd></div>
              <div><dt>Duration</dt><dd>3 days</dd></div>
            </dl>
          </div>
        </Reveal>

        <Reveal className="cl-feature-card">
          <div className="cl-feature-card__heading">
            <span className="cl-icon-tile"><Layers3 size={22} /></span>
            <div><h3>Related complaints, grouped</h3></div>
          </div>
          <div className="cl-cluster">
            <div className="cl-cluster__dots" aria-hidden="true">
              {Array.from({ length: 19 }, (_, index) => <i key={index} />)}
            </div>
            <strong><span>8</span> related complaints</strong>
          </div>
          <p className="cl-feature-caption">Similar wording or not, same issue.</p>
        </Reveal>

        <Reveal className="cl-feature-card">
          <div className="cl-feature-card__heading">
            <span className="cl-icon-tile"><Gauge size={22} /></span>
            <div><h3>Urgency, with the reason</h3></div>
          </div>
          <div className="cl-urgency-row">
            <span>Urgency</span><span className="cl-urgency">High</span>
          </div>
          <p className="cl-urgency-reason">Possible public-health risk, prolonged issue.</p>
          <ConfidenceMeter />
        </Reveal>

        <Reveal className="cl-feature-card cl-feature-card--wide cl-feature-card--accountability">
          <div className="cl-feature-card__heading">
            <span className="cl-icon-tile"><ShieldCheck size={22} /></span>
            <div>
              <h3>Accountability from filing to fix</h3>
              <p>People stay in control at each step of the process.</p>
            </div>
          </div>
          <ul className="cl-accountability-list">
            <li><Clock3 size={18} /> SLA monitoring</li>
            <li><ArrowUpRight size={18} /> Auto-escalation</li>
            <li><Check size={18} /> Citizen verification</li>
            <li><Shield size={18} /> AI audit trail</li>
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

const overviewStats = [
  { value: '3+1', label: 'English, Urdu, Roman Urdu and mixed language' },
  { value: '10', label: 'Stages from Understand to Audit' },
  { value: '4', label: 'Role dashboards: Citizen, Officer, Supervisor, Administrator' },
  { value: '100%', label: 'AI decisions logged for review', accent: true },
];

function GlanceBand() {
  return (
    <section className="cl-glance cl-grain">
      <div className="cl-container">
        <Reveal className="cl-glance__grid">
          <div className="cl-glance__intro">
            <p className="cl-eyebrow">At a glance</p>
            <h2>Built around one workflow.</h2>
            <p>From the first description to the final human review, each step stays visible.</p>
            <PillLink to="/features" secondary>Explore the platform</PillLink>
          </div>
          <div className="cl-stat-grid">
            {overviewStats.map(({ value, label, accent }) => (
              <div className="cl-stat-cell" key={label}>
                <strong className={accent ? 'is-accent' : ''}>{value}</strong>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </Reveal>
        <figure className="cl-principle-quote">
          <blockquote><span aria-hidden="true">“</span> AI recommends. People decide. <span aria-hidden="true">”</span></blockquote>
          <figcaption>
            <span className="cl-check-chip"><Check size={14} /></span>
            The human-in-the-loop principle behind CivicLens AI
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

const principles = [
  { icon: ShieldCheck, title: 'Human-in-the-loop', body: 'Low confidence goes to review' },
  { icon: Sparkles, title: 'Explainable AI', body: 'Reasons shown with every suggestion' },
  { icon: FileSearch, title: 'Audit trail', body: 'Decisions and overrides logged' },
  { icon: LockKeyhole, title: 'Role-based access', body: 'Four dashboards, four permission sets' },
];

function TrustSection() {
  return (
    <section className="cl-section cl-container cl-trust">
      <Reveal className="cl-trust__copy">
        <p className="cl-eyebrow">Trust and oversight</p>
        <h2>Transparent by design, reviewed by people.</h2>
        <p>
          Low-confidence cases can be sent to a human review queue. AI suggestions are there to
          support people, not replace their judgement.
        </p>
        <ul className="cl-trust-list">
          <li><LockKeyhole size={19} /> Role-based access for citizens, officers, supervisors and administrators</li>
          <li><EyeOff size={19} /> Location and citizen data minimized on public and aggregate views</li>
          <li><FileSearch size={19} /> Every AI decision and override recorded in an audit trail</li>
        </ul>
      </Reveal>
      <Reveal className="cl-principles-card" delay={0.06}>
        <div className="cl-principles-card__head">
          <h3>Design principles</h3>
          <span><Check size={14} /> Human override on</span>
        </div>
        <div className="cl-principle-grid">
          {principles.map(({ icon: Icon, title, body }) => (
            <div className="cl-principle-tile" key={title}>
              <span className="cl-icon-tile"><Icon size={19} /></span>
              <strong>{title}</strong>
              <span>{body}</span>
            </div>
          ))}
        </div>
        <Link className="cl-principles-link" to="/how-it-works">
          <span className="cl-icon-tile"><FileSearch size={19} /></span>
          <strong>How CivicLens AI works</strong>
          <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </Reveal>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="cl-final-cta cl-grain">
      <div className="cl-final-cta__orb" aria-hidden="true" />
      <Reveal className="cl-final-cta__inner">
        <span className="cl-final-cta__pill"><MessageSquare size={16} /> Describe it in your own words</span>
        <h2>Report it once.<br />Track it until it&apos;s fixed.</h2>
        <p>Share what happened. CivicLens AI helps organize the details for accountable follow-up.</p>
        <div className="cl-final-cta__actions">
          <PillLink to="/citizen/complaints/new">Submit a Complaint</PillLink>
          <PillLink to="/citizen/complaints" secondary>Track a Complaint</PillLink>
        </div>
        <p className="cl-prototype-note">
          CivicLens AI is an academic prototype and is not an official government portal.
        </p>
      </Reveal>
    </section>
  );
}

export default function LandingPage() {
  return (
    <div className="cl-landing">
      <HeroSection />
      <ServiceAreasStrip />
      <FeatureBento />
      <GlanceBand />
      <TrustSection />
      <FinalCta />
    </div>
  );
}
