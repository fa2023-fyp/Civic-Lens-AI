import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  BadgeCheck,
  Check,
  CircleAlert,
  Clock3,
  HelpCircle,
  Link2Off,
  LockKeyhole,
  ShieldCheck,
} from 'lucide-react';
import { GlassCard, IconTile, Pill } from '../../components/glass/GlassComponents.jsx';
import { Button } from '../../components/ui/Button/Button.jsx';
import { InlineAlert } from '../../components/ui/InlineAlert/InlineAlert.jsx';
import { PasswordInput } from '../../components/ui/PasswordInput/PasswordInput.jsx';
import { useI18n } from '../../i18n/I18nContext.jsx';
import { api } from '../../services/api.js';
import './AuthPages.css';
import './ResetPasswordPage.css';

export default function ResetPasswordPage() {
  const { t } = useI18n();
  const params = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const token = params.token || searchParams.get('token') || '';

  const [tokenStatus, setTokenStatus] = useState('checking'); // 'checking' | 'valid' | 'expired' | 'already-used' | 'invalid'
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [shake, setShake] = useState(false);
  const stateHeadingRef = useRef(null);
  const errorRef = useRef(null);

  const rules = [
    { id: 'length', met: newPassword.length >= 8 },
    { id: 'case', met: /[a-z]/.test(newPassword) && /[A-Z]/.test(newPassword) },
    { id: 'number', met: /\d/.test(newPassword) },
    { id: 'symbol', met: /[^A-Za-z0-9]/.test(newPassword) },
  ];
  const passwordValid = rules.every((rule) => rule.met);
  const canSubmit =
    passwordValid && confirmPassword.length > 0 && newPassword === confirmPassword;

  useEffect(() => {
    let active = true;

    async function checkToken() {
      if (!token) {
        if (active) setTokenStatus('invalid');
        return;
      }

      setTokenStatus('checking');
      try {
        const result = await api.auth.verifyResetToken(token);
        if (!active) return;
        if (result.status === 'valid') {
          setTokenStatus('valid');
        } else if (result.status === 'already-used') {
          setTokenStatus('already-used');
        } else if (result.status === 'expired') {
          setTokenStatus('expired');
        } else {
          setTokenStatus('invalid');
        }
      } catch {
        if (active) setTokenStatus('invalid');
      }
    }

    checkToken();
    return () => {
      active = false;
    };
  }, [token]);

  useEffect(() => {
    if (tokenStatus !== 'checking') {
      stateHeadingRef.current?.focus();
    }
  }, [tokenStatus, success]);

  useEffect(() => {
    if (submitError) errorRef.current?.focus();
  }, [submitError]);

  function triggerShake() {
    setShake(false);
    window.requestAnimationFrame(() => setShake(true));
  }

  function validate() {
    const nextErrors = {};
    if (!passwordValid) {
      nextErrors.password = t('authPages.register.errors.password');
    }
    if (newPassword !== confirmPassword) {
      nextErrors.confirmPassword = t('authPages.resetPassword.passwordMismatch');
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitError('');

    if (!validate()) {
      triggerShake();
      return;
    }

    setSubmitting(true);
    try {
      await api.auth.reset({ token, password: newPassword });
      setSuccess(true);
      // Mark token status to prevent reuse on back/re-submission
      setTokenStatus('already-used');
    } catch (err) {
      if (err?.code === 'AUTH_RESET_TOKEN_ALREADY_USED') {
        setTokenStatus('already-used');
      } else if (err?.code === 'AUTH_RESET_TOKEN_EXPIRED') {
        setTokenStatus('expired');
      } else {
        setSubmitError(t('authPages.login.genericError'));
        triggerShake();
      }
    } finally {
      setSubmitting(false);
    }
  }

  if (success) {
    return (
      <div className="reset-password cl-teal cl-aurora-page">
        <section className="reset-password__pitch" aria-labelledby="reset-password-pitch-title">
          <Pill className="reset-password__badge">
            <span className="reset-password__badge-dot" aria-hidden="true" />
            Account recovery
          </Pill>
          <h1 id="reset-password-pitch-title">
            Choose a new <span>password.</span>
          </h1>
          <p className="reset-password__description">
            Pick something strong that you don't use anywhere else.
          </p>
          <p className="reset-password__prototype">{t('app.notice')}</p>
        </section>
        <GlassCard as="section" className="reset-password__card" aria-labelledby="reset-password-state-title">
          <div className="reset-password__mobile-logo" aria-label={t('app.name')}>
            <span aria-hidden="true">◉</span>
            <strong>{t('app.name')}</strong>
          </div>
          <div className="reset-password__success" role="status" aria-live="polite">
            <IconTile className="reset-password__success-icon"><Check size={30} aria-hidden="true" /></IconTile>
            <h2 ref={stateHeadingRef} id="reset-password-state-title" tabIndex={-1}>
              {t('authPages.resetPassword.successTitle')}
            </h2>
            <p>{t('authPages.resetPassword.successBody')}</p>
            <Button
              type="button"
              variant="cta"
              fullWidth
              iconEnd={<ArrowRight size={18} aria-hidden="true" />}
              onClick={() => navigate('/login', { replace: true })}
            >
              {t('authPages.resetPassword.goToLogin')}
            </Button>
          </div>
        </GlassCard>
      </div>
    );
  }

  if (tokenStatus === 'checking') {
    return (
      <div className="reset-password cl-teal cl-aurora-page" aria-busy="true">
        <span className="sr-only">Checking your reset link</span>
        <section className="reset-password__pitch" aria-hidden="true">
          <Pill className="reset-password__badge">Account recovery</Pill>
          <h1>Checking your <span>reset link.</span></h1>
        </section>
        <GlassCard as="section" className="reset-password__card reset-password__skeleton-card">
          <div className="reset-password__mobile-logo" aria-label={t('app.name')}>
            <span aria-hidden="true">◉</span><strong>{t('app.name')}</strong>
          </div>
          <IconTile><LockKeyhole size={22} aria-hidden="true" /></IconTile>
          <span className="reset-password__skeleton reset-password__skeleton--title" />
          <span className="reset-password__skeleton reset-password__skeleton--line" />
          <span className="reset-password__skeleton reset-password__skeleton--field" />
          <span className="reset-password__skeleton reset-password__skeleton--field" />
          <span className="reset-password__skeleton reset-password__skeleton--button" />
        </GlassCard>
      </div>
    );
  }

  if (tokenStatus === 'expired') {
    return (
      <div className="reset-password cl-teal cl-aurora-page">
        <section className="reset-password__pitch" aria-labelledby="reset-password-pitch-title">
          <Pill className="reset-password__badge">Link expired</Pill>
          <h1 id="reset-password-pitch-title">
            This link is <span>no longer valid.</span>
          </h1>
          <p className="reset-password__description">
            Reset links only work for a limited time, so you'll need a new one.
          </p>
          <p className="reset-password__prototype">{t('app.notice')}</p>
        </section>
        <GlassCard as="section" className="reset-password__card" aria-labelledby="reset-password-state-title">
          <div className="reset-password__mobile-logo" aria-label={t('app.name')}>
            <span aria-hidden="true">◉</span><strong>{t('app.name')}</strong>
          </div>
          <div className="reset-password__state">
            <IconTile className="reset-password__icon-tile reset-password__icon-tile--warning">
              <Clock3 size={24} aria-hidden="true" />
            </IconTile>
            <h2 ref={stateHeadingRef} id="reset-password-state-title" tabIndex={-1}>
              {t('authPages.resetPassword.expiredTitle')}
            </h2>
            <p>{t('authPages.resetPassword.expiredBody')}</p>
            <Button as={Link} to="/forgot-password" variant="cta" fullWidth iconEnd={<ArrowRight size={18} aria-hidden="true" />}>
              {t('authPages.resetPassword.requestNew')}
            </Button>
            <Button as={Link} to="/login" variant="secondary" fullWidth>
              {t('authPages.forgotPassword.backToLogin')}
            </Button>
            <Link className="reset-password__help" to="/help">
              <HelpCircle size={16} aria-hidden="true" /> Need help? Visit the help center
            </Link>
          </div>
        </GlassCard>
      </div>
    );
  }

  if (tokenStatus === 'already-used') {
    return (
      <div className="reset-password cl-teal cl-aurora-page">
        <section className="reset-password__pitch" aria-labelledby="reset-password-pitch-title">
          <Pill className="reset-password__badge">Link already used</Pill>
          <h1 id="reset-password-pitch-title">
            This link has <span>already been used.</span>
          </h1>
          <p className="reset-password__description">
            If you changed your password, you can sign in now.
          </p>
          <p className="reset-password__prototype">{t('app.notice')}</p>
        </section>
        <GlassCard as="section" className="reset-password__card" aria-labelledby="reset-password-state-title">
          <div className="reset-password__mobile-logo" aria-label={t('app.name')}>
            <span aria-hidden="true">◉</span><strong>{t('app.name')}</strong>
          </div>
          <div className="reset-password__state">
            <IconTile className="reset-password__icon-tile reset-password__icon-tile--success">
              <BadgeCheck size={24} aria-hidden="true" />
            </IconTile>
            <h2 ref={stateHeadingRef} id="reset-password-state-title" tabIndex={-1}>
              {t('authPages.resetPassword.alreadyUsedTitle')}
            </h2>
            <p>{t('authPages.resetPassword.alreadyUsedBody')}</p>
            <Button as={Link} to="/login" variant="cta" fullWidth iconEnd={<ArrowRight size={18} aria-hidden="true" />}>
              {t('authPages.resetPassword.goToLogin')}
            </Button>
            <Button as={Link} to="/forgot-password" variant="secondary" fullWidth>
              {t('authPages.resetPassword.requestNew')}
            </Button>
            <p className="reset-password__hint">Didn't change your password? Request a new link.</p>
            <Link className="reset-password__help" to="/help">
              <HelpCircle size={16} aria-hidden="true" /> Need help? Visit the help center
            </Link>
          </div>
        </GlassCard>
      </div>
    );
  }

  if (tokenStatus === 'invalid') {
    if (!token) {
      return (
        <div className="auth-page">
          <header className="auth-page__header">
            <p>{t('authPages.resetPassword.kicker')}</p>
            <h1>{t('authPages.resetPassword.invalidTitle')}</h1>
          </header>
          <InlineAlert tone="danger" title={t('authPages.resetPassword.invalidTitle')}>
            {t('authPages.resetPassword.invalidBody')}
          </InlineAlert>
          <div className="auth-page__form">
            <Button type="button" variant="cta" fullWidth onClick={() => navigate('/forgot-password')}>
              {t('authPages.resetPassword.requestNew')}
            </Button>
          </div>
          <p className="auth-page__switch">
            <Link to="/login">{t('authPages.forgotPassword.backToLogin')}</Link>
          </p>
        </div>
      );
    }

    return (
      <div className="reset-password cl-teal cl-aurora-page">
        <section className="reset-password__pitch" aria-labelledby="reset-password-pitch-title">
          <Pill className="reset-password__badge">Invalid reset link</Pill>
          <h1 id="reset-password-pitch-title">
            This reset link <span>couldn’t be verified.</span>
          </h1>
          <p className="reset-password__description">
            Request a new link to continue account recovery.
          </p>
          <p className="reset-password__prototype">{t('app.notice')}</p>
        </section>
        <GlassCard as="section" className="reset-password__card" aria-labelledby="reset-password-state-title">
          <div className="reset-password__mobile-logo" aria-label={t('app.name')}>
            <span aria-hidden="true">◉</span><strong>{t('app.name')}</strong>
          </div>
          <div className="reset-password__state">
            <IconTile className="reset-password__icon-tile reset-password__icon-tile--danger">
              <Link2Off size={24} aria-hidden="true" />
            </IconTile>
            <h2 ref={stateHeadingRef} id="reset-password-state-title" tabIndex={-1}>
              {t('authPages.resetPassword.invalidTitle')}
            </h2>
            <p>{t('authPages.resetPassword.invalidBody')}</p>
            <Button as={Link} to="/forgot-password" variant="cta" fullWidth iconEnd={<ArrowRight size={18} aria-hidden="true" />}>
              {t('authPages.resetPassword.requestNew')}
            </Button>
            <Button as={Link} to="/login" variant="secondary" fullWidth>
              {t('authPages.forgotPassword.backToLogin')}
            </Button>
          </div>
        </GlassCard>
      </div>
    );
  }

  return (
    <div className={`reset-password cl-teal cl-aurora-page${shake ? ' anim-shake' : ''}`}>
      <section className="reset-password__pitch" aria-labelledby="reset-password-pitch-title">
        <Pill className="reset-password__badge">
          <span className="reset-password__badge-dot" aria-hidden="true" />
          Account recovery
        </Pill>
        <h1 id="reset-password-pitch-title">
          Choose a new <span>password.</span>
        </h1>
        <p className="reset-password__description">
          Pick something strong that you don't use anywhere else.
        </p>
        <ul className="reset-password__benefits">
          <li><IconTile><ShieldCheck size={20} aria-hidden="true" /></IconTile><span>Use at least the minimum length shown</span></li>
          <li><IconTile className="reset-password__icon-tile--emerald"><LockKeyhole size={20} aria-hidden="true" /></IconTile><span>Avoid reusing old passwords</span></li>
        </ul>
        <p className="reset-password__prototype">{t('app.notice')}</p>
      </section>

      <GlassCard as="section" className="reset-password__card" aria-labelledby="reset-password-state-title">
        <div className="reset-password__mobile-logo" aria-label={t('app.name')}>
          <span aria-hidden="true">◉</span><strong>{t('app.name')}</strong>
        </div>
        <header className="reset-password__header">
          <p>{t('authPages.resetPassword.kicker')}</p>
          <h2 ref={stateHeadingRef} id="reset-password-state-title" tabIndex={-1}>
            {t('authPages.resetPassword.title')}
          </h2>
          <p>{t('authPages.resetPassword.body')}</p>
        </header>

        <div className="reset-password__token-notice">
          <Clock3 size={16} aria-hidden="true" />
          <span>{t('authPages.resetPassword.tokenNotice')}</span>
        </div>

        {submitError ? (
          <div ref={errorRef} className="reset-password__error" tabIndex={-1}>
            <InlineAlert tone="danger">
              <CircleAlert size={16} aria-hidden="true" /> {submitError}
            </InlineAlert>
          </div>
        ) : null}

        <form className="reset-password__form" onSubmit={handleSubmit} noValidate aria-busy={submitting}>
          <PasswordInput
            id="newPassword"
            name="newPassword"
            label={t('authPages.resetPassword.password')}
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            error={errors.password}
            required
            autoComplete="new-password"
            disabled={submitting}
          />

          <ul className="reset-password__rules" aria-label={t('authPages.resetPassword.rulesLabel')} aria-live="polite">
            {rules.map((rule) => (
              <li className={rule.met ? 'is-met' : ''} key={rule.id}>
                {rule.met ? <Check size={14} aria-hidden="true" /> : <span aria-hidden="true">○</span>}
                <span>{t(`authPages.resetPassword.rules.${rule.id}`)}</span>
              </li>
            ))}
          </ul>

          <PasswordInput
            id="confirmPassword"
            name="confirmPassword"
            label={t('authPages.resetPassword.confirmPassword')}
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            error={errors.confirmPassword}
            showStrength={false}
            required
            autoComplete="new-password"
            disabled={submitting}
          />

          <span id="reset-password-submit-help" className="reset-password__submit-help">
            {canSubmit ? '' : 'Complete the password requirements and match both passwords.'}
          </span>
          <Button
            type="submit"
            variant="cta"
            fullWidth
            loading={submitting}
            disabled={!canSubmit || submitting}
            aria-describedby="reset-password-submit-help"
            iconEnd={<ArrowRight size={18} aria-hidden="true" />}
          >
            {t('authPages.resetPassword.submit')}
          </Button>
        </form>

        <p className="reset-password__back">
          <Link to="/login">{t('authPages.forgotPassword.backToLogin')}</Link>
        </p>
      </GlassCard>
    </div>
  );
}
