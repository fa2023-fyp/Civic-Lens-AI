import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Accordion as BaseAccordion } from '../ui/Accordion/Accordion.jsx';
import './glass.css';
import '../../styles/civic-lens-theme.css';

export function pageScope(className) {
  return ['cl-teal', className].filter(Boolean).join(' ');
}

function Action({ variant, to, href, type = 'button', className = '', children, ...props }) {
  const classes = [`cl-button cl-button--${variant}`, className].filter(Boolean).join(' ');
  const content = (
    <>
      <span>{children}</span>
      {variant === 'mint' ? <ArrowRight className="cl-button__arrow" size={18} aria-hidden="true" /> : null}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {content}
    </button>
  );
}

export function MintButton(props) {
  return <Action variant="mint" {...props} />;
}

export function GlassRingButton(props) {
  return <Action variant="ring" {...props} />;
}

export function GlassCard({ as: Element = 'article', className = '', children, ...props }) {
  return (
    <Element className={['cl-glass-card', className].filter(Boolean).join(' ')} {...props}>
      {children}
    </Element>
  );
}

export function SectionHeader({ eyebrow, title, description, className = '' }) {
  return (
    <header className={['cl-section-header', className].filter(Boolean).join(' ')}>
      {eyebrow ? <p className="cl-section-header__eyebrow">{eyebrow}</p> : null}
      <h2 className="cl-section-header__title">{title}</h2>
      {description ? <p className="cl-section-header__description">{description}</p> : null}
    </header>
  );
}

export function BentoGrid({ columns = 3, className = '', children, ...props }) {
  return (
    <div
      className={['cl-bento-grid', `cl-bento-grid--${columns}`, className].filter(Boolean).join(' ')}
      {...props}
    >
      {children}
    </div>
  );
}

export function IconTile({ icon, className = '', children }) {
  return (
    <span className={['cl-icon-tile', className].filter(Boolean).join(' ')} aria-hidden="true">
      {icon || children}
    </span>
  );
}

export function Pill({ className = '', children, ...props }) {
  return (
    <span className={['cl-pill', className].filter(Boolean).join(' ')} {...props}>
      {children}
    </span>
  );
}

export function StatCell({ label, value, detail, className = '' }) {
  return (
    <div className={['cl-stat-cell', className].filter(Boolean).join(' ')}>
      <span className="cl-stat-cell__label">{label}</span>
      <strong className="cl-stat-cell__value tabular-nums">{value}</strong>
      {detail ? <span className="cl-stat-cell__detail">{detail}</span> : null}
    </div>
  );
}

export function AIBadge({ children = 'AI-suggested', className = '' }) {
  return (
    <span className={['cl-ai-badge', className].filter(Boolean).join(' ')}>
      {children}
    </span>
  );
}

export function ConfidenceMeter({ value, label = 'AI-suggested', className = '' }) {
  const boundedValue = Math.min(100, Math.max(0, Number(value) || 0));
  return (
    <div className={['cl-confidence-meter', className].filter(Boolean).join(' ')}>
      <div className="cl-confidence-meter__label">
        <span>{label}</span>
        <span className="tabular-nums">{boundedValue}%</span>
      </div>
      <div
        className="cl-confidence-meter__track"
        role="meter"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={boundedValue}
        style={{ '--cl-progress': `${boundedValue}%` }}
      >
        <span className="cl-confidence-meter__fill" />
      </div>
    </div>
  );
}

export function LanguageTag({ language = 'mixed', className = '' }) {
  return (
    <span className={['cl-language-tag', `cl-language-tag--${language.toLowerCase()}`, className].filter(Boolean).join(' ')}>
      {language}
    </span>
  );
}

export function StatusChip({ status, className = '', children }) {
  return (
    <span className={['cl-status-chip', `cl-status-chip--${status}`, className].filter(Boolean).join(' ')}>
      {children || status}
    </span>
  );
}

export function UrgencyChip({ urgency, className = '', children }) {
  return (
    <span className={['cl-urgency-chip', `cl-urgency-chip--${urgency}`, className].filter(Boolean).join(' ')}>
      {children || urgency}
    </span>
  );
}

export function Skeleton({ className = '', ...props }) {
  return <span className={['cl-skeleton', className].filter(Boolean).join(' ')} aria-hidden="true" {...props} />;
}

export function EmptyState({ title, description, action, className = '' }) {
  return (
    <div className={['cl-empty-state', className].filter(Boolean).join(' ')} role="status">
      <h3>{title}</h3>
      {description ? <p>{description}</p> : null}
      {action}
    </div>
  );
}

export function FormPanel({ className = '', children, ...props }) {
  return (
    <section className={['cl-form-panel cl-light', className].filter(Boolean).join(' ')} {...props}>
      {children}
    </section>
  );
}

export function GlassAccordion({ className = '', ...props }) {
  return <BaseAccordion className={['cl-accordion', className].filter(Boolean).join(' ')} {...props} />;
}

export function CtaBand({
  eyebrow,
  title,
  description,
  primaryLabel,
  primaryTo,
  secondaryLabel,
  secondaryTo,
  className = '',
}) {
  return (
    <section className={['cl-cta-band cl-grain', className].filter(Boolean).join(' ')}>
      {eyebrow ? <p className="cl-cta-band__eyebrow">{eyebrow}</p> : null}
      <h2 className="cl-cta-band__title">{title}</h2>
      {description ? <p className="cl-cta-band__description">{description}</p> : null}
      <div className="cl-cta-band__actions">
        {primaryLabel ? <MintButton to={primaryTo}>{primaryLabel}</MintButton> : null}
        {secondaryLabel ? <GlassRingButton to={secondaryTo}>{secondaryLabel}</GlassRingButton> : null}
      </div>
    </section>
  );
}
