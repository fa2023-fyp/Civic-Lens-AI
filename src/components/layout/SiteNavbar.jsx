import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { useAuth } from '../../context/AuthContext.jsx';
import { useI18n } from '../../i18n/I18nContext.jsx';
import { useToast } from '../ui/ToastProvider/ToastProvider.jsx';
import { PillNav } from '../navigation/PillNav.jsx';

const dashboardKeys = {
  citizen: 'routes.pages.citizenDashboard',
  officer: 'routes.pages.officerDashboard',
  supervisor: 'routes.pages.supervisorDashboard',
  admin: 'routes.pages.adminDashboard',
};

function LanguageMenu() {
  const { language, changeLanguage, t } = useI18n();

  return (
    <details className="site-navbar__language">
      <summary
        className="site-navbar__pill pill-nav__link"
        aria-label={t('app.language')}
      >
        <span className="site-navbar__pill-label">
          {language === 'ur' ? t('app.urdu') : t('app.englishShort')}
        </span>
        <ChevronDown size={14} aria-hidden="true" />
      </summary>
      <div className="site-navbar__language-menu" role="group" aria-label={t('app.language')}>
        <button type="button" aria-pressed={language === 'en'} onClick={() => changeLanguage('en')}>
          {t('app.englishShort')}
        </button>
        <button type="button" aria-pressed={language === 'ur'} onClick={() => changeLanguage('ur')}>
          {t('app.urdu')}
        </button>
        <button
          type="button"
          disabled
          title="Roman Urdu is not available in the current translations"
        >
          Roman
        </button>
      </div>
    </details>
  );
}

function AccountAction() {
  const { t } = useI18n();
  const { user, logout } = useAuth();
  const { toast } = useToast();

  async function handleLogout() {
    try {
      await logout();
    } catch (error) {
      toast(error instanceof Error ? error.message : t('common.errorMessage'), 'error');
    }
  }

  if (!user) {
    return (
      <Link className="site-navbar__pill pill-nav__link site-navbar__login" to="/login">
        <span className="site-navbar__pill-label">{t('routes.pages.login')}</span>
      </Link>
    );
  }

  return (
    <details className="site-navbar__account">
      <summary
        className="site-navbar__pill pill-nav__link"
        aria-label={t('publicLayout.profileMenu', { name: user.name })}
      >
        <span className="site-navbar__avatar" aria-hidden="true">
          {user.name.slice(0, 1).toLocaleUpperCase()}
        </span>
        <span className="site-navbar__pill-label site-navbar__account-name">{user.name}</span>
        <ChevronDown size={14} aria-hidden="true" />
      </summary>
      <div className="site-navbar__account-menu">
        <Link to={`/${user.role}/dashboard`}>{t(dashboardKeys[user.role])}</Link>
        <button type="button" onClick={handleLogout}>
          {t('common.actions.signOut')}
        </button>
      </div>
    </details>
  );
}

function NavActions({ mobile = false }) {
  const { t } = useI18n();

  return (
    <div className={mobile ? 'site-navbar__mobile-actions' : 'site-navbar__actions'}>
      <LanguageMenu />
      <AccountAction />
      <Link className="site-navbar__pill pill-nav__link site-navbar__submit" to="/citizen/complaints/new">
        <span className="site-navbar__pill-label">{t('routes.pages.newComplaint')}</span>
      </Link>
    </div>
  );
}

export function SiteNavbar() {
  const { t, language } = useI18n();
  const items = [
    { href: '/', label: t('common.navigation.home') },
    { href: '/how-it-works', label: t('routes.pages.howItWorks') },
    {
      href: '/transparency',
      label: language === 'ur' ? 'شفافیت' : 'Insights',
    },
    { href: '/about', label: t('publicPages.about.kicker') },
  ];

  return (
    <>
      <PillNav
        logo={
          <>
            <span className="site-navbar__mark">◉</span>
            <span className="pill-nav__brand-name">{t('app.name')}</span>
            <span
              className="pill-nav__prototype"
              title={t('publicLayout.prototypePillTooltip')}
            >
              Prototype
            </span>
          </>
        }
        items={items}
        desktopActions={<NavActions />}
        mobileActions={<NavActions mobile />}
        label={t('publicLayout.primaryNavigation')}
        menuLabel={t('publicLayout.openNavigation')}
        logoLabel={`${t('app.name')} ${t('common.navigation.home')}`}
      />
      <style>{siteNavbarStyles}</style>
    </>
  );
}

const siteNavbarStyles = `
.site-navbar__mark {
  display: inline-grid;
  inline-size: 1.5rem;
  block-size: 1.5rem;
  place-items: center;
  color: var(--cl-cream);
  font-size: 1.25rem;
}
.site-navbar__actions { display: flex; align-items: center; gap: 0.5rem; }
.site-navbar__language,
.site-navbar__account { position: relative; }
.site-navbar__pill {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  border: 1px solid var(--hairline);
  border-radius: var(--radius-pill);
  padding: 0.5rem 0.875rem;
  background: var(--white);
  color: var(--cl-text-dark);
  transition:
    color var(--dur-fast) ease,
    background-color var(--dur-fast) ease,
    border-color var(--dur-fast) ease;
}
.site-navbar__pill::before {
  position: absolute;
  z-index: -1;
  inset-block-start: 50%;
  inset-inline-start: 50%;
  inline-size: 2.5rem;
  block-size: 2.5rem;
  margin-block-start: -1.25rem;
  margin-inline-start: -1.25rem;
  border-radius: 50%;
  background: var(--cl-teal-950);
  content: '';
  pointer-events: none;
  transform: translateY(120%) scale(1);
  transition: transform 400ms cubic-bezier(0.2, 0.7, 0.2, 1);
}
.pill-nav .site-navbar__pill:hover,
.pill-nav .site-navbar__pill:focus-visible {
  color: var(--cl-cream);
}
.site-navbar__pill:hover::before,
.site-navbar__pill:focus-visible::before {
  transform: translateY(0) scale(10, 4);
}
.site-navbar__pill-label,
.site-navbar__pill > svg {
  position: relative;
  z-index: 1;
}
.site-navbar__language summary,
.site-navbar__account summary,
.site-navbar__login,
.site-navbar__submit {
  display: inline-flex;
  min-block-size: 2.5rem;
  align-items: center;
  justify-content: center;
  gap: 0.375rem;
  font-size: 0.8125rem;
  font-weight: 600;
  line-height: 1.2;
  text-decoration: none;
  white-space: nowrap;
  cursor: pointer;
  list-style: none;
}
.site-navbar__language summary::-webkit-details-marker,
.site-navbar__account summary::-webkit-details-marker { display: none; }
.site-navbar__submit {
  border-color: var(--cl-mint);
  background: var(--cl-mint);
  color: var(--cl-teal-950);
}
.site-navbar__submit::before { background: var(--cl-teal-950); }
.pill-nav .site-navbar__submit:hover,
.pill-nav .site-navbar__submit:focus-visible { color: var(--cl-cream); }
.site-navbar__submit:active { transform: scale(0.98); }
.site-navbar__language summary:focus-visible,
.site-navbar__account summary:focus-visible,
.site-navbar__login:focus-visible,
.site-navbar__submit:focus-visible { outline: 2px solid var(--emerald-600); outline-offset: 2px; }
.site-navbar__language-menu,
.site-navbar__account-menu {
  position: absolute;
  z-index: var(--z-dropdown);
  inset-block-start: calc(100% + 0.5rem);
  inset-inline-end: 0;
  display: grid;
  min-inline-size: 8rem;
  gap: 0.25rem;
  border: 1px solid var(--hairline);
  border-radius: 0.75rem;
  padding: 0.375rem;
  background: var(--surface);
  box-shadow: var(--shadow-sm);
}
.site-navbar__language-menu button,
.site-navbar__account-menu a,
.site-navbar__account-menu button {
  display: flex;
  min-block-size: 2.25rem;
  align-items: center;
  border: 0;
  border-radius: 0.5rem;
  padding: 0.5rem 0.625rem;
  background: transparent;
  color: var(--cl-body);
  font: inherit;
  text-align: start;
  text-decoration: none;
  white-space: nowrap;
}
.site-navbar__language-menu button:hover,
.site-navbar__account-menu a:hover,
.site-navbar__account-menu button:hover { background: var(--brand-soft); }
.site-navbar__language-menu button:disabled { color: var(--text-muted); cursor: not-allowed; }
.site-navbar__language-menu button[aria-pressed='true'] { color: var(--cl-mint); font-weight: 700; }
.site-navbar__avatar {
  display: inline-grid;
  inline-size: 1.375rem;
  block-size: 1.375rem;
  place-items: center;
  border-radius: 50%;
  background: var(--cl-surface-light);
  color: var(--cl-text-dark);
  font-size: 0.75rem;
}
.site-navbar__account-name { max-inline-size: 8rem; overflow: hidden; text-overflow: ellipsis; }
.site-navbar__mobile-actions { display: grid; gap: 0.625rem; }
.site-navbar__mobile-actions .site-navbar__language summary,
.site-navbar__mobile-actions .site-navbar__account summary,
.site-navbar__mobile-actions .site-navbar__login,
.site-navbar__mobile-actions .site-navbar__submit { display: flex; inline-size: 100%; }
.site-navbar__mobile-actions .site-navbar__language-menu,
.site-navbar__mobile-actions .site-navbar__account-menu {
  position: static;
  margin-block-start: 0.375rem;
  box-shadow: none;
}
@media (prefers-reduced-motion: reduce) {
  .site-navbar__pill { transition-duration: 120ms; }
  .site-navbar__pill::before { display: none; }
  .pill-nav .site-navbar__pill:hover,
  .pill-nav .site-navbar__pill:focus-visible { background: var(--cl-teal-950); }
  .pill-nav .site-navbar__submit:hover,
  .pill-nav .site-navbar__submit:focus-visible { background: var(--cl-teal-950); }
}
`;
