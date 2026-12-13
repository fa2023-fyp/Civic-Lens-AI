import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, LifeBuoy, Mail, ShieldCheck } from 'lucide-react';
import { GlassCard, IconTile, Pill } from '../../components/glass/GlassComponents.jsx';
import { Button } from '../../components/ui/Button/Button.jsx';
import { InlineAlert } from '../../components/ui/InlineAlert/InlineAlert.jsx';
import { Input } from '../../components/ui/Input/Input.jsx';
import { useI18n } from '../../i18n/I18nContext.jsx';
import { api } from '../../services/api.js';
import './ForgotPasswordPage.css';

const recoveryCopy = {
  en: {
    badge: 'Account recovery',
    headline: "Locked out? We'll get you",
    highlight: 'back in.',
    description: "Enter the email you registered with and we'll send you a link to set a new password.",
    privacy: 'We never show whether an email is registered',
    instructions: 'Use the link from your email to set a new password',
    help: 'Need help? Visit the help center',
  },
  ur: {
    badge: 'اکاؤنٹ کی بحالی',
    headline: 'اکاؤنٹ تک رسائی نہیں؟',
    highlight: 'ہم مدد کریں گے۔',
    description: 'اپنا رجسٹرڈ ای میل درج کریں، ہم نیا پاس ورڈ بنانے کے لیے ایک لنک بھیجیں گے۔',
    privacy: 'ہم یہ ظاہر نہیں کرتے کہ ای میل رجسٹرڈ ہے یا نہیں',
    instructions: 'نیا پاس ورڈ بنانے کے لیے ای میل کا لنک استعمال کریں',
    help: 'مدد چاہیے؟ ہیلپ سینٹر دیکھیں',
  },
};

export default function ForgotPasswordPage() {
  const { t, language } = useI18n();
  const copy = recoveryCopy[language] || recoveryCopy.en;
  const [identifier, setIdentifier] = useState('citizen@civiclens.pk');
  const [submitting, setSubmitting] = useState(false);
  const [issuedToken, setIssuedToken] = useState(null);
  const [error, setError] = useState('');
  const [shake, setShake] = useState(false);
  const errorRef = useRef(null);
  const successHeadingRef = useRef(null);

  useEffect(() => {
    if (issuedToken) {
      successHeadingRef.current?.focus();
    } else if (error) {
      errorRef.current?.focus();
    }
  }, [error, issuedToken]);

  function triggerShake() {
    setShake(false);
    window.requestAnimationFrame(() => setShake(true));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (!identifier.trim()) {
      setError(t('authPages.register.errors.identifier'));
      triggerShake();
      return;
    }

    setSubmitting(true);
    setError('');

    try {
      const response = await api.auth.forgot({ email: identifier.trim() });
      setIssuedToken(response?.resetToken || 'demo-reset-token-valid');
    } catch {
      setError(t('authPages.login.genericError'));
      triggerShake();
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className={`auth-page cl-teal cl-aurora-page cl-forgot-password${shake ? ' anim-shake' : ''}`}>
      <section className="forgot-password__pitch" aria-labelledby="forgot-password-pitch-title">
        <Pill className="forgot-password__badge">
          <span className="forgot-password__badge-dot" aria-hidden="true" />
          {copy.badge}
        </Pill>
        <h1 id="forgot-password-pitch-title">
          {copy.headline} <span>{copy.highlight}</span>
        </h1>
        <p className="forgot-password__description">{copy.description}</p>
        <ul className="forgot-password__benefits">
          <li>
            <IconTile className="forgot-password__icon-tile">
              <ShieldCheck size={20} aria-hidden="true" />
            </IconTile>
            <span>{copy.privacy}</span>
          </li>
          <li>
            <IconTile className="forgot-password__icon-tile forgot-password__icon-tile--emerald">
              <Mail size={20} aria-hidden="true" />
            </IconTile>
            <span>{copy.instructions}</span>
          </li>
          <li>
            <IconTile className="forgot-password__icon-tile">
              <LifeBuoy size={20} aria-hidden="true" />
            </IconTile>
            <Link to="/help">{copy.help}</Link>
          </li>
        </ul>
        <p className="forgot-password__prototype">{t('app.notice')}</p>
      </section>

      <GlassCard
        as="section"
        className="forgot-password__card"
        aria-labelledby="forgot-password-title"
      >
        <header className="forgot-password__header">
          <p>{t('authPages.forgotPassword.kicker')}</p>
          <h2 id="forgot-password-title">{t('authPages.forgotPassword.title')}</h2>
          <p>{t('authPages.forgotPassword.body')}</p>
        </header>

        {error ? (
          <div ref={errorRef} className="forgot-password__error" id="forgot-password-error" tabIndex={-1}>
            <InlineAlert tone="danger">{error}</InlineAlert>
          </div>
        ) : null}

        {issuedToken ? (
          <div className="forgot-password__success" role="status" aria-live="polite">
            <span className="forgot-password__success-icon" aria-hidden="true">
              <Check size={30} strokeWidth={2.5} />
            </span>
            <h3 ref={successHeadingRef} tabIndex={-1}>
              {t('authPages.forgotPassword.successTitle')}
            </h3>
            <p>{t('authPages.forgotPassword.successBody')}</p>
            <div className="forgot-password__success-action">
              <Button as={Link} to="/login" variant="secondary" fullWidth>
                {t('authPages.forgotPassword.backToLogin')}
              </Button>
            </div>

            <aside className="forgot-password__demo" aria-labelledby="auth-demo-token-title">
              <p>{t('authPages.login.demoLabel')}</p>
              <h3 id="auth-demo-token-title">{t('authPages.forgotPassword.demoLink')}</h3>
              <div className="forgot-password__demo-links">
                <Link to={`/reset-password/${issuedToken}`}>
                  {t('authPages.forgotPassword.openResetLink')} <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <Link to="/reset-password/expired-token-demo">
                  {t('authPages.forgotPassword.testExpiredLink')}
                </Link>
                <Link to="/reset-password/used-token-demo">
                  {t('authPages.forgotPassword.testUsedLink')}
                </Link>
              </div>
            </aside>
          </div>
        ) : (
          <form className="forgot-password__form" onSubmit={handleSubmit} noValidate aria-busy={submitting}>
            <Input
              id="forgotIdentifier"
              label={t('authPages.forgotPassword.identifier')}
              placeholder={t('authPages.forgotPassword.identifierPlaceholder')}
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              leadingIcon={<Mail size={18} aria-hidden="true" />}
              required
              type="email"
              autoComplete="email"
              aria-invalid={Boolean(error) || undefined}
              aria-describedby={error ? 'forgot-password-error' : undefined}
              disabled={submitting}
            />

            <Button
              type="submit"
              variant="cta"
              fullWidth
              loading={submitting}
              iconEnd={<ArrowRight size={18} aria-hidden="true" />}
            >
              {t('authPages.forgotPassword.submit')}
            </Button>
          </form>
        )}

        {!issuedToken ? (
          <p className="forgot-password__back">
            <Link to="/login">{t('authPages.forgotPassword.backToLogin')}</Link>
          </p>
        ) : null}

        {!issuedToken ? (
          <aside className="forgot-password__demo" aria-labelledby="auth-demo-shortcuts-title">
            <p>{t('authPages.login.demoLabel')}</p>
            <h3 id="auth-demo-shortcuts-title">
              {t('authPages.forgotPassword.testExpiredLink')} / {t('authPages.forgotPassword.testUsedLink')}
            </h3>
            <div className="forgot-password__demo-links">
              <Link to="/reset-password/demo-reset-token-valid">
                {t('authPages.forgotPassword.openResetLink')} (Valid 30 min)
              </Link>
              <Link to="/reset-password/expired-token-demo">
                {t('authPages.forgotPassword.testExpiredLink')}
              </Link>
              <Link to="/reset-password/used-token-demo">
                {t('authPages.forgotPassword.testUsedLink')}
              </Link>
            </div>
          </aside>
        ) : null}
      </GlassCard>
    </div>
  );
}
