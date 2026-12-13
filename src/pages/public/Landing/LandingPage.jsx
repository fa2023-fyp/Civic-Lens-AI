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
import { useI18n } from '../../../i18n/I18nContext.jsx';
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
  const { t } = useI18n();

  return (
    <div className="cl-confidence">
      <div className="cl-confidence__meta">
        <span>{t('landing.home.aiSuggested')}</span>
        <span className="cl-mono">{value}%</span>
      </div>
      <div
        className="cl-confidence__track"
        aria-label={t('landing.home.aiConfidence', { value })}
      >
        <span style={{ '--confidence': `${value}%` }} />
      </div>
    </div>
  );
}

function useDemoCountdown() {
  const { t } = useI18n();
  const [minutesLeft, setMinutesLeft] = useState(4 * 60 + 12);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setMinutesLeft((current) => Math.max(0, current - 1));
    }, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  const hours = Math.floor(minutesLeft / 60);
  const minutes = minutesLeft % 60;
  return t('landing.home.slaCountdown', {
    hours: String(hours).padStart(2, '0'),
    minutes: String(minutes).padStart(2, '0'),
  });
}

function IntelligenceChart() {
  const { t } = useI18n();

  return (
    <div className="cl-chart">
      <div className="cl-chart__heading">
        <span>{t('landing.home.relatedComplaints')}</span>
        <span className="cl-chart__trend">+8</span>
      </div>
      <svg
        className="cl-chart__svg"
        viewBox="0 0 360 70"
        role="img"
        aria-label={t('landing.home.chartAriaLabel')}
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
  const { t } = useI18n();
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
            <strong>{t('landing.home.incomingComplaint')}</strong>
            <span className="cl-mono">CL-2026-04817 · Model Town</span>
          </div>
          <span className="cl-live"><i /> {t('landing.home.liveDemo')}</span>
        </header>

        <div className="cl-mock__body">
          {!ready ? (
            <div className="cl-mock__skeleton" aria-label={t('landing.home.loadingDemo')}>
              <span />
              <span />
              <span />
            </div>
          ) : (
            <>
              <section
                className="cl-mock__original"
                aria-label={t('landing.home.originalComplaint')}
              >
                <div className="cl-mock__original-head">
                  <span className="cl-language-tag">{t('landing.home.romanUrdu')}</span>
                  <div
                    className="cl-language-switch"
                    role="group"
                    aria-label={t('landing.home.complaintLanguage')}
                  >
                    {['roman', 'urdu', 'english'].map((view) => (
                      <button
                        key={view}
                        type="button"
                        aria-pressed={languageView === view}
                        onClick={() => setLanguageView(view)}
                      >
                        {view === 'roman'
                          ? t('landing.home.roman')
                          : view === 'urdu'
                            ? t('landing.home.urdu')
                            : t('landing.home.english')}
                      </button>
                    ))}
                  </div>
                </div>
                <p className={languageView === 'urdu' ? 'is-urdu' : ''} dir="auto">
                  {complaintText}
                </p>
              </section>

              <div
                className="cl-mock__fields"
                aria-label={t('landing.home.extractedDetails')}
              >
                <span>{t('landing.home.sewerOverflow')}</span>
                <span>{t('landing.home.threeDays')}</span>
                <span>{t('landing.home.modelTown')}</span>
              </div>

              <section
                className="cl-recommendation"
                aria-label={t('landing.home.aiRecommendation')}
              >
                <div className="cl-recommendation__top">
                  <div className="cl-recommendation__department">
                    <span className="cl-urgency">{t('landing.home.high')}</span>
                    <div>
                      <span className="cl-recommendation__label">
                        {t('landing.home.recommendedDepartment')}
                      </span>
                      <strong>{t('landing.home.sewerageDepartment')}</strong>
                    </div>
                  </div>
                  <button
                    className={`cl-override${override ? ' is-active' : ''}`}
                    type="button"
                    aria-pressed={override}
                    onClick={() => setOverride((current) => !current)}
                  >
                    {override
                      ? t('landing.home.overrideNoted')
                      : t('landing.home.override')}
                  </button>
                </div>
                <ConfidenceMeter />
                <p className="cl-recommendation__reason">
                  {t('landing.home.recommendationReason')}
                  {override ? ` ${t('landing.home.humanReviewCanChange')}` : ''}
                </p>
              </section>

              <div className="cl-mock__bottom">
                <span className="cl-sla"><Clock3 size={15} aria-hidden="true" />{sla}</span>
                <span className="cl-demo-note">{t('landing.home.illustrativeDemoData')}</span>
              </div>
              <IntelligenceChart />
            </>
          )}
        </div>
      </article>
      <div
        className="cl-floating-id"
        aria-label={t('landing.home.routedAriaLabel')}
      >
        <div><span className="cl-floating-id__mark">C</span><span>CivicLens AI</span></div>
        <strong className="cl-mono">CL-2026-04817</strong>
        <span className="cl-floating-id__routed">
          <i /> {t('landing.home.routed')}
        </span>
      </div>
    </div>
  );
}

function HeroSection() {
  const { t } = useI18n();

  return (
    <section className="cl-hero cl-grain">
      <div className="cl-container cl-hero__grid">
        <Reveal className="cl-hero__copy">
          <span className="cl-new-pill">
            <b>{t('landing.home.new')}</b> {t('landing.home.newPill')}
          </span>
          <h1>
            {t('landing.home.heroLineOne')}
            <br />
            {t('landing.home.heroLineTwo')}
            <br />
            {t('landing.home.heroLineThree')} <span>{t('landing.home.heroAccent')}</span>
          </h1>
          <p className="cl-hero__lead">{t('landing.home.heroLead')}</p>
          <div className="cl-hero__actions">
            <PillLink to="/citizen/complaints/new">
              {t('landing.home.submitComplaint')}
            </PillLink>
            <PillLink to="/how-it-works" secondary icon={CirclePlay}>
              {t('landing.home.seeHowItWorks')}
            </PillLink>
          </div>
          <ul className="cl-trust-row">
            <li><Languages size={17} /> {t('landing.home.languages')}</li>
            <li><ShieldCheck size={17} /> {t('landing.home.humanInLoop')}</li>
            <li className="cl-trust-row__desktop">
              <BadgeCheck size={17} /> {t('landing.home.everyDecisionAudited')}
            </li>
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
  { icon: Trash2, labelKey: 'sanitation' },
  { icon: Waves, labelKey: 'sewerage' },
  { icon: Droplets, labelKey: 'water' },
  { icon: Zap, labelKey: 'electricity' },
  { icon: Route, labelKey: 'roads' },
  { icon: TreePine, labelKey: 'parks', className: 'cl-service-chip--last' },
];

function ServiceAreasStrip() {
  const { t } = useI18n();

  return (
    <section
      className="cl-service-strip"
      aria-label={t('landing.home.civicServiceAreas')}
    >
      <div className="cl-container">
        <div className="cl-service-strip__rule" />
        <p>{t('landing.home.builtForServices')}</p>
        <ul>
          {serviceAreas.map(({ icon: Icon, labelKey, className = '' }) => (
            <li className={className} key={labelKey}>
              <Icon size={19} strokeWidth={1.8} aria-hidden="true" />
              <span>{t(`landing.home.service.${labelKey}`)}</span>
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
  const { t } = useI18n();

  return (
    <section className="cl-section cl-container" id="features">
      <Reveal>
        <FeatureHeading
          eyebrow={t('landing.home.featureEyebrow')}
          title={t('landing.home.featureTitle')}
        >
          {t('landing.home.featureLead')}
        </FeatureHeading>
      </Reveal>
      <div className="cl-bento">
        <Reveal className="cl-feature-card cl-feature-card--wide">
          <div className="cl-feature-card__heading">
            <span className="cl-icon-tile"><Languages size={23} /></span>
            <div>
              <h3>{t('landing.home.understandsTitle')}</h3>
              <p>{t('landing.home.understandsBody')}</p>
            </div>
          </div>
          <div className="cl-language-flow">
            <blockquote dir="auto">{romanComplaint}</blockquote>
            <ArrowRight className="cl-language-flow__arrow" size={23} aria-hidden="true" />
            <dl>
              <div><dt>{t('landing.home.languageLabel')}</dt><dd>{t('landing.home.romanUrdu')}</dd></div>
              <div><dt>{t('landing.home.categoryLabel')}</dt><dd>{t('landing.home.sewerage')}</dd></div>
              <div><dt>{t('landing.home.issueLabel')}</dt><dd>{t('landing.home.sewerOverflow')}</dd></div>
              <div><dt>{t('landing.home.durationLabel')}</dt><dd>{t('landing.home.threeDays')}</dd></div>
            </dl>
          </div>
        </Reveal>

        <Reveal className="cl-feature-card">
          <div className="cl-feature-card__heading">
            <span className="cl-icon-tile"><Layers3 size={22} /></span>
            <div><h3>{t('landing.home.relatedGrouped')}</h3></div>
          </div>
          <div className="cl-cluster">
            <div className="cl-cluster__dots" aria-hidden="true">
              {Array.from({ length: 19 }, (_, index) => <i key={index} />)}
            </div>
            <strong><span>8</span> {t('landing.home.relatedCount')}</strong>
          </div>
          <p className="cl-feature-caption">{t('landing.home.relatedCaption')}</p>
        </Reveal>

        <Reveal className="cl-feature-card">
          <div className="cl-feature-card__heading">
            <span className="cl-icon-tile"><Gauge size={22} /></span>
            <div><h3>{t('landing.home.urgencyReasonTitle')}</h3></div>
          </div>
          <div className="cl-urgency-row">
            <span>{t('landing.home.urgencyLabel')}</span>
            <span className="cl-urgency">{t('landing.home.high')}</span>
          </div>
          <p className="cl-urgency-reason">{t('landing.home.urgencyReason')}</p>
          <ConfidenceMeter />
        </Reveal>

        <Reveal className="cl-feature-card cl-feature-card--wide cl-feature-card--accountability">
          <div className="cl-feature-card__heading">
            <span className="cl-icon-tile"><ShieldCheck size={22} /></span>
            <div>
              <h3>{t('landing.home.accountabilityTitle')}</h3>
              <p>{t('landing.home.accountabilityBody')}</p>
            </div>
          </div>
          <ul className="cl-accountability-list">
            <li><Clock3 size={18} /> {t('landing.home.slaMonitoring')}</li>
            <li><ArrowUpRight size={18} /> {t('landing.home.autoEscalation')}</li>
            <li><Check size={18} /> {t('landing.home.citizenVerification')}</li>
            <li><Shield size={18} /> {t('landing.home.aiAuditTrail')}</li>
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

const overviewStats = [
  { value: '3+1', labelKey: 'languages' },
  { value: '10', labelKey: 'stages' },
  { value: '4', labelKey: 'dashboards' },
  { value: '100%', labelKey: 'decisions', accent: true },
];

function GlanceBand() {
  const { t } = useI18n();

  return (
    <section className="cl-glance cl-grain">
      <div className="cl-container">
        <Reveal className="cl-glance__grid">
          <div className="cl-glance__intro">
            <p className="cl-eyebrow">{t('landing.home.atAGlance')}</p>
            <h2>{t('landing.home.workflowTitle')}</h2>
            <p>{t('landing.home.workflowLead')}</p>
            <PillLink to="/features" secondary>
              {t('landing.home.explorePlatform')}
            </PillLink>
          </div>
          <div className="cl-stat-grid">
            {overviewStats.map(({ value, labelKey, accent }) => (
              <div className="cl-stat-cell" key={labelKey}>
                <strong className={accent ? 'is-accent' : ''}>{value}</strong>
                <span>{t(`landing.home.stat.${labelKey}`)}</span>
              </div>
            ))}
          </div>
        </Reveal>
        <figure className="cl-principle-quote">
          <blockquote>
            <span aria-hidden="true">“</span>
            {' '}{t('landing.home.principleQuote')}{' '}
            <span aria-hidden="true">”</span>
          </blockquote>
          <figcaption>
            <span className="cl-check-chip"><Check size={14} /></span>
            {t('landing.home.principleCaption')}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

const principles = [
  { icon: ShieldCheck, key: 'humanInLoop' },
  { icon: Sparkles, key: 'explainable' },
  { icon: FileSearch, key: 'audit' },
  { icon: LockKeyhole, key: 'access' },
];

function TrustSection() {
  const { t } = useI18n();

  return (
    <section className="cl-section cl-container cl-trust">
      <Reveal className="cl-trust__copy">
        <p className="cl-eyebrow">{t('landing.home.trustEyebrow')}</p>
        <h2>{t('landing.home.trustTitle')}</h2>
        <p>{t('landing.home.trustLead')}</p>
        <ul className="cl-trust-list">
          <li><LockKeyhole size={19} /> {t('landing.home.roleBasedAccess')}</li>
          <li><EyeOff size={19} /> {t('landing.home.dataMinimized')}</li>
          <li><FileSearch size={19} /> {t('landing.home.auditRecorded')}</li>
        </ul>
      </Reveal>
      <Reveal className="cl-principles-card" delay={0.06}>
        <div className="cl-principles-card__head">
          <h3>{t('landing.home.designPrinciples')}</h3>
          <span><Check size={14} /> {t('landing.home.humanOverrideOn')}</span>
        </div>
        <div className="cl-principle-grid">
          {principles.map(({ icon: Icon, key }) => (
            <div className="cl-principle-tile" key={key}>
              <span className="cl-icon-tile"><Icon size={19} /></span>
              <strong>{t(`landing.home.principle.${key}.title`)}</strong>
              <span>{t(`landing.home.principle.${key}.body`)}</span>
            </div>
          ))}
        </div>
        <Link className="cl-principles-link" to="/how-it-works">
          <span className="cl-icon-tile"><FileSearch size={19} /></span>
          <strong>{t('landing.home.howItWorks')}</strong>
          <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </Reveal>
    </section>
  );
}

function FinalCta() {
  const { t } = useI18n();

  return (
    <section className="cl-final-cta cl-grain">
      <div className="cl-final-cta__orb" aria-hidden="true" />
      <Reveal className="cl-final-cta__inner">
        <span className="cl-final-cta__pill">
          <MessageSquare size={16} /> {t('landing.home.describeInWords')}
        </span>
        <h2>{t('landing.home.finalTitle')}<br />{t('landing.home.finalSubtitle')}</h2>
        <p>{t('landing.home.finalLead')}</p>
        <div className="cl-final-cta__actions">
          <PillLink to="/citizen/complaints/new">
            {t('landing.home.submitComplaint')}
          </PillLink>
          <PillLink to="/citizen/complaints" secondary>
            {t('landing.home.trackComplaint')}
          </PillLink>
        </div>
        <p className="cl-prototype-note">
          {t('landing.home.prototypeNote')}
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
