import { useCallback, useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { useAuth } from '../../context/AuthContext.jsx';
import { useFocusTrap } from '../../hooks/useFocusTrap.js';
import { useI18n } from '../../i18n/I18nContext.jsx';
import { Avatar } from '../ui/Avatar/Avatar.jsx';
import { Icon } from '../ui/Icon/Icon.jsx';
import { ThemeToggle } from '../ui/ThemeToggle/ThemeToggle.jsx';
import { useToast } from '../ui/ToastProvider/ToastProvider.jsx';
import './DashboardLayout.css';

const navigationByRole = {
  citizen: [
    { to: '/citizen/dashboard', labelKey: 'common.navigation.home', icon: 'chart-bar', end: true },
    { to: '/citizen/complaints', labelKey: 'routes.pages.citizenComplaints', icon: 'file', end: true },
    { to: '/citizen/complaints/new', labelKey: 'layouts.citizen.submit', icon: 'plus', end: true },
    { to: '/citizen/alerts', labelKey: 'routes.pages.alerts', icon: 'bell', end: true },
    { to: '/citizen/profile', labelKey: 'routes.pages.profile', icon: 'user', end: true },
  ],
  officer: [
    { to: '/officer/dashboard', labelKey: 'routes.pages.officerDashboard', icon: 'chart-bar', end: true },
    { to: '/officer/assignments', labelKey: 'routes.pages.assignments', icon: 'clipboard', end: true },
    { to: '/officer/review-queue', labelKey: 'routes.pages.reviewQueue', icon: 'check-circle', end: true },
    { to: '/officer/clusters', labelKey: 'routes.pages.clusters', icon: 'layers' },
  ],
  supervisor: [
    { to: '/supervisor/dashboard', labelKey: 'routes.pages.supervisorDashboard', icon: 'chart-bar', end: true },
    { to: '/supervisor/analytics', labelKey: 'routes.pages.analytics', icon: 'chart-line', end: true },
    { to: '/supervisor/review-queue', labelKey: 'routes.pages.reviewQueue', icon: 'check-circle', end: true },
    { to: '/supervisor/escalations', labelKey: 'routes.pages.escalations', icon: 'alert-triangle' },
  ],
  admin: [
    { to: '/admin/dashboard', labelKey: 'routes.pages.adminDashboard', icon: 'chart-bar', end: true },
    { to: '/admin/analytics', labelKey: 'routes.pages.analytics', icon: 'chart-line', end: true },
    { to: '/admin/reports', labelKey: 'routes.pages.adminDashboard', icon: 'file', end: true },
    { to: '/admin/map', labelKey: 'routes.pages.adminDashboard', icon: 'map', end: true },
    { to: '/admin/ai-performance', labelKey: 'routes.pages.aiTransparency', icon: 'sparkles', end: true },
    { to: '/admin/audit', labelKey: 'routes.pages.audit', icon: 'clipboard', end: true },
    { to: '/admin/users', labelKey: 'routes.pages.users', icon: 'users', end: true },
    { to: '/admin/settings', labelKey: 'routes.pages.settings', icon: 'settings', end: true },
  ],
};

const dashboardActions = {
  citizen: {
    to: '/citizen/complaints/new',
    label: { en: 'New complaint', ur: 'نئی شکایت' },
    focusTitle: { en: 'Quick complaint', ur: 'فوری شکایت' },
    focusText: { en: 'Describe the issue in your own words and language.', ur: 'مسئلہ اپنے الفاظ اور زبان میں بیان کریں۔' },
    icon: 'plus',
  },
  officer: {
    to: '/officer/assignments',
    label: { en: 'Open next case', ur: 'اگلا کیس کھولیں' },
    focusTitle: { en: 'Next SLA', ur: 'اگلی SLA' },
    focusText: { en: 'Review assigned cases approaching their service deadline.', ur: 'سروس کی آخری تاریخ کے قریب شکایات کا جائزہ لیں۔' },
    icon: 'alarm',
  },
  supervisor: {
    to: '/supervisor/escalations',
    label: { en: 'Review escalations', ur: 'درجۂ بالا شکایات دیکھیں' },
    focusTitle: { en: 'Escalations', ur: 'درجۂ بالا شکایات' },
    focusText: { en: 'Review escalated cases and their reasons.', ur: 'درجۂ بالا شکایات اور ان کی وجوہات دیکھیں۔' },
    icon: 'alert-triangle',
  },
  admin: {
    to: '/admin/reports',
    label: { en: 'Export report', ur: 'رپورٹ برآمد کریں' },
    focusTitle: { en: 'System overview', ur: 'نظام کا جائزہ' },
    focusText: { en: 'Review service trends and accountability records.', ur: 'سروس کے رجحانات اور جوابدہی کے ریکارڈ دیکھیں۔' },
    icon: 'chart-line',
  },
};

const searchLabelKeys = {
  citizen: 'citizenComplaints.searchLabel',
  officer: 'officerDashboard.searchLabel',
  supervisor: 'supervisorDashboard.searchLabel',
  admin: 'layouts.staff.searchLabel',
};

const searchPlaceholderKeys = {
  citizen: 'citizenComplaints.searchPlaceholder',
  officer: 'officerDashboard.searchPlaceholder',
  supervisor: 'supervisorDashboard.searchPlaceholder',
  admin: 'layouts.staff.searchLabel',
};

function LanguageOptions() {
  const { language, changeLanguage, t } = useI18n();

  return (
    <div className="dashboard-layout__languages" role="group" aria-label={t('app.language')}>
      <button
        type="button"
        aria-pressed={language === 'en'}
        onClick={() => changeLanguage('en')}
      >
        EN
      </button>
      <button
        type="button"
        aria-pressed={language === 'ur'}
        onClick={() => changeLanguage('ur')}
      >
        اردو
      </button>
      <button
        type="button"
        disabled
        title="Roman Urdu is not available in the current translations"
      >
        Roman
      </button>
    </div>
  );
}

function DashboardNavigation({ role, onNavigate, mobile = false, pathname }) {
  const { t } = useI18n();
  const items = navigationByRole[role];
  const visibleItems = mobile ? items.slice(0, 4) : items;

  return (
    <nav
      className={mobile ? 'dashboard-layout__bottom-nav' : 'dashboard-layout__navigation'}
      aria-label={t('layouts.staff.navigation')}
    >
      {visibleItems.map((item) => {
        const active =
          pathname === item.to ||
          (!item.end && pathname.startsWith(`${item.to}/`)) ||
          (role === 'citizen' && item.to === '/citizen/dashboard' && pathname === '/citizen');
        return (
          <NavLink
            key={item.to}
            className={`dashboard-layout__nav-link${active ? ' is-active' : ''}`}
            to={item.to}
            end={item.end}
            aria-current={active ? 'page' : undefined}
            title={t(item.labelKey)}
            onClick={onNavigate}
          >
            <Icon name={item.icon} size={18} />
            <span>{t(item.labelKey)}</span>
          </NavLink>
        );
      })}
    </nav>
  );
}

function ProfileMenu({ user, role, onLogout }) {
  const { t } = useI18n();
  const name = user?.name ?? t(`routes.roles.${role}`);

  return (
    <details className="dashboard-layout__profile">
      <summary aria-label={t('layouts.staff.profileMenu', { name })}>
        <Avatar name={name} size="sm" />
        <span className="dashboard-layout__profile-name">{name}</span>
        <Icon name="chevron-down" size={16} />
      </summary>
      <div className="dashboard-layout__profile-menu">
        <strong>{name}</strong>
        <span>{t(`routes.roles.${role}`)}</span>
        <button type="button" onClick={onLogout}>
          {t('common.actions.signOut')}
        </button>
      </div>
    </details>
  );
}

export function DashboardLayout({ children, role }) {
  const { pathname } = useLocation();
  const { user, logout } = useAuth();
  const { t, language, formatDate } = useI18n();
  const { toast } = useToast();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [reducedMotion, setReducedMotion] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const rootRef = useRef(null);
  const sidebarRef = useRef(null);
  const menuToggleId = useId();
  const action = dashboardActions[role];
  const name = user?.name ?? t(`routes.roles.${role}`);
  const roleNavigation = navigationByRole[role];
  const notificationTo =
    role === 'citizen'
      ? '/citizen/alerts'
      : role === 'supervisor'
        ? '/supervisor/escalations'
        : role === 'admin'
          ? '/admin/audit'
          : '/officer/review-queue';
  const greeting =
    language === 'ur'
      ? `خوش آمدید، ${name}`
      : `${new Date().getHours() < 12 ? 'Good morning' : 'Good afternoon'}, ${name}`;
  const closeSidebar = useCallback(() => setSidebarOpen(false), []);

  useFocusTrap(sidebarRef, sidebarOpen, closeSidebar);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handlePreference = (event) => setReducedMotion(event.matches);
    mediaQuery.addEventListener('change', handlePreference);
    return () => mediaQuery.removeEventListener('change', handlePreference);
  }, []);

  useEffect(() => {
    closeSidebar();
  }, [pathname, closeSidebar]);

  useEffect(() => {
    if (!sidebarOpen) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [sidebarOpen]);

  useLayoutEffect(() => {
    if (!rootRef.current || reducedMotion) return undefined;
    const context = gsap.context(() => {
      gsap.fromTo(
        rootRef.current.querySelectorAll(
          '.dashboard-layout__sidebar-heading, .dashboard-layout__focus-card, .dashboard-layout__topbar, .dashboard-layout__content > .route-view > * > *',
        ),
        { autoAlpha: 0, y: 12 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.4,
          stagger: 0.05,
          ease: 'cubic-bezier(.16,1,.3,1)',
          clearProps: 'all',
        },
      );
    }, rootRef);
    return () => context.revert();
  }, [pathname, reducedMotion]);

  const today = useMemo(
    () =>
      formatDate(new Date(), {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      }),
    [formatDate, language],
  );

  const handleLogout = useCallback(async () => {
    try {
      await logout();
    } catch (error) {
      toast(error instanceof Error ? error.message : t('common.errorMessage'), 'error');
    }
  }, [logout, t, toast]);

  return (
    <div
      className={`dashboard-layout dashboard-layout--${role}${sidebarOpen ? ' is-menu-open' : ''}${reducedMotion ? ' is-reduced-motion' : ''}`}
      ref={rootRef}
    >
      <a className="skip-link" href="#main-content">
        {t('app.skip')}
      </a>
      {sidebarOpen ? (
        <button
          className="dashboard-layout__backdrop"
          type="button"
          aria-label={t('layouts.staff.closeSidebar')}
          onClick={closeSidebar}
        />
      ) : null}
      <aside
        className="dashboard-layout__sidebar"
        id={menuToggleId}
        ref={sidebarRef}
        role={sidebarOpen ? 'dialog' : undefined}
        aria-modal={sidebarOpen || undefined}
        aria-label={sidebarOpen ? t(`routes.roles.${role}`) : undefined}
        tabIndex={sidebarOpen ? -1 : undefined}
      >
        <Link className="dashboard-layout__brand" to={`/${role}/dashboard`}>
          <span className="dashboard-layout__logo" aria-hidden="true">C</span>
          <span className="dashboard-layout__brand-name">CivicLens AI</span>
          <span className="dashboard-layout__role-badge">{t(`routes.roles.${role}`)}</span>
        </Link>

        <DashboardNavigation role={role} pathname={pathname} onNavigate={closeSidebar} />

        <Link className="dashboard-layout__focus-card" to={action.to}>
          <span className="dashboard-layout__focus-icon" aria-hidden="true">
            <Icon name={action.icon} size={18} />
          </span>
          <span className="dashboard-layout__focus-copy">
            <strong>{action.focusTitle[language === 'ur' ? 'ur' : 'en']}</strong>
            <span>{action.focusText[language === 'ur' ? 'ur' : 'en']}</span>
          </span>
        </Link>

        <div className="dashboard-layout__sidebar-footer">
          <div className="dashboard-layout__preferences">
            <LanguageOptions />
            <ThemeToggle />
          </div>
          <ProfileMenu user={user} role={role} onLogout={handleLogout} />
        </div>
      </aside>

      <div className="dashboard-layout__workspace">
        <header className="dashboard-layout__topbar">
          <div className="dashboard-layout__greeting">
            <p>{t(`routes.roles.${role}`)}</p>
            <h1>{greeting}</h1>
            <time dateTime={new Date().toISOString()}>{today}</time>
          </div>

          <form
            className="dashboard-layout__search"
            role="search"
            onSubmit={(event) => event.preventDefault()}
          >
            <label className="sr-only" htmlFor={`${menuToggleId}-search`}>
              {t(searchLabelKeys[role])}
            </label>
            <Icon name="search" size={18} />
            <input
              id={`${menuToggleId}-search`}
              type="search"
              placeholder={t(searchPlaceholderKeys[role])}
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </form>

          <div className="dashboard-layout__tools">
            <Link
              className="dashboard-layout__icon-link"
              to={notificationTo}
              aria-label={t('layouts.staff.notifications')}
            >
              <Icon name="bell" size={19} />
              <span className="dashboard-layout__notification-dot" aria-hidden="true" />
            </Link>
            <Link className="dashboard-layout__primary" to={action.to}>
              {action.label[language === 'ur' ? 'ur' : 'en']}
            </Link>
            <ProfileMenu user={user} role={role} onLogout={handleLogout} />
            <button
              className="dashboard-layout__mobile-toggle"
              type="button"
              aria-label={t('layouts.staff.openSidebar')}
              aria-expanded={sidebarOpen}
              aria-controls={menuToggleId}
              onClick={() => setSidebarOpen(true)}
            >
              <Icon name="menu" size={20} />
            </button>
          </div>
        </header>

        <main className="dashboard-layout__content" id="main-content" tabIndex={-1}>
          {children}
        </main>
      </div>

      <DashboardNavigation
        role={role}
        pathname={pathname}
        mobile
        onNavigate={closeSidebar}
      />
    </div>
  );
}
