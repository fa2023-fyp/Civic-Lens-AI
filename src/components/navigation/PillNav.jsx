import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { useFocusTrap } from '../../hooks/useFocusTrap.js';

const reducedMotionQuery = '(prefers-reduced-motion: reduce)';

function isActivePath(pathname, href) {
  if (href === '/') return pathname === '/';
  return pathname === href || pathname.startsWith(`${href}/`);
}

function NavigationLink({ item, active, onNavigate }) {
  const className = `pill-nav__mobile-link${active ? ' is-active' : ''}`;
  if (item.href.startsWith('#')) {
    return (
      <a className={className} href={item.href} onClick={onNavigate}>
        {item.label}
      </a>
    );
  }

  return (
    <Link
      className={className}
      to={item.href}
      aria-current={active ? 'page' : undefined}
      onClick={onNavigate}
    >
      {item.label}
    </Link>
  );
}

export function PillNav({
  logo,
  logoHref = '/',
  items,
  desktopActions,
  mobileActions,
  label = 'Main navigation',
  menuLabel = 'Toggle navigation',
  logoLabel = 'CivicLens home',
}) {
  const { pathname } = useLocation();
  const generatedId = useId();
  const rootRef = useRef(null);
  const logoMarkRef = useRef(null);
  const mobileMenuRef = useRef(null);
  const itemRefs = useRef([]);
  const circleRefs = useRef([]);
  const tlRefs = useRef([]);
  const activeTweenRefs = useRef([]);
  const logoTweenRef = useRef(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(reducedMotionQuery).matches,
  );

  const closeMobileMenu = useCallback(() => setMobileOpen(false), []);
  useFocusTrap(mobileMenuRef, mobileOpen, closeMobileMenu);

  useEffect(() => {
    const mediaQuery = window.matchMedia(reducedMotionQuery);
    const updatePreference = (event) => setReducedMotion(event.matches);
    mediaQuery.addEventListener('change', updatePreference);
    return () => mediaQuery.removeEventListener('change', updatePreference);
  }, []);

  useEffect(() => {
    closeMobileMenu();
  }, [pathname, closeMobileMenu]);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileOpen]);

  const activeHref = items.find((item) => isActivePath(pathname, item.href))?.href ?? '';

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const context = gsap.context(() => {
      itemRefs.current.forEach((link, index) => {
        const circle = circleRefs.current[index];
        if (!link || !circle) return;

        gsap.set(circle, { yPercent: reducedMotion ? 0 : 120, scale: 1 });
        if (!reducedMotion) {
          tlRefs.current[index] = gsap
            .timeline({ paused: true })
            .to(circle, { yPercent: 0, scale: 4, duration: 0.42, ease: 'power3.out' });
        }
      });

      if (!reducedMotion) {
        gsap.fromTo(
          root.querySelectorAll('.pill-nav__entrance'),
          { autoAlpha: 0, y: 8 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.32,
            stagger: 0.04,
            ease: 'power2.out',
            clearProps: 'all',
          },
        );
      }

      if (!reducedMotion && logoMarkRef.current) {
        logoTweenRef.current = gsap.to(logoMarkRef.current, {
          rotation: 360,
          duration: 0.65,
          ease: 'power2.out',
          paused: true,
        });
      }
    }, root);

    return () => {
      tlRefs.current.forEach((timeline) => timeline?.kill());
      activeTweenRefs.current.forEach((tween) => tween?.kill());
      logoTweenRef.current?.kill();
      tlRefs.current = [];
      activeTweenRefs.current = [];
      logoTweenRef.current = null;
      context.revert();
    };
  }, [reducedMotion]);

  useEffect(() => {
    itemRefs.current.forEach((link, index) => {
      if (!link) return;
      const active = link.dataset.href === activeHref;
      link.dataset.active = String(active);
      activeTweenRefs.current[index]?.kill();
      activeTweenRefs.current[index] = gsap.to(link, {
        color: active ? 'var(--cl-emerald)' : 'var(--cl-text-dark)',
        duration: reducedMotion ? 0.12 : 0.18,
        ease: 'power1.out',
        overwrite: true,
      });
    });
  }, [activeHref, reducedMotion]);

  function setPillHovered(index, hovered) {
    const link = itemRefs.current[index];
    if (!link) return;

    if (!reducedMotion) {
      const timeline = tlRefs.current[index];
      if (hovered) timeline?.play();
      else timeline?.reverse();
    }

    activeTweenRefs.current[index]?.kill();
    activeTweenRefs.current[index] = gsap.to(link, {
      color: hovered
        ? 'var(--cl-cream)'
        : link.dataset.active === 'true'
          ? 'var(--cl-emerald)'
          : 'var(--cl-text-dark)',
      duration: reducedMotion ? 0.12 : 0.18,
      ease: 'power1.out',
      overwrite: true,
    });
  }

  function renderDesktopLink(item, index) {
    const active = item.href === activeHref;
    const props = {
      className: `pill-nav__link${active ? ' is-active' : ''}`,
      'aria-current': active ? 'page' : undefined,
      'data-href': item.href,
      'data-active': String(active),
      onPointerEnter: () => setPillHovered(index, true),
      onPointerLeave: () => setPillHovered(index, false),
      onFocus: () => setPillHovered(index, true),
      onBlur: () => setPillHovered(index, false),
    };

    return item.href.startsWith('#') ? (
      <a
        {...props}
        href={item.href}
        key={item.href}
        ref={(node) => (itemRefs.current[index] = node)}
      >
        <span className="pill-nav__circle" ref={(node) => (circleRefs.current[index] = node)} />
        <span className="pill-nav__link-label">{item.label}</span>
      </a>
    ) : (
      <Link
        {...props}
        to={item.href}
        key={item.href}
        ref={(node) => (itemRefs.current[index] = node)}
      >
        <span className="pill-nav__circle" ref={(node) => (circleRefs.current[index] = node)} />
        <span className="pill-nav__link-label">{item.label}</span>
      </Link>
    );
  }

  return (
    <>
      <style>{styles}</style>
      <header
        className={`pill-nav${reducedMotion ? ' pill-nav--reduced-motion' : ''}`}
        ref={rootRef}
      >
        <div className="pill-nav__row">
          <div className="pill-nav__brand-links">
            <Link
              className="pill-nav__brand pill-nav__entrance"
              to={logoHref}
              aria-label={logoLabel}
              onMouseEnter={() => logoTweenRef.current?.restart()}
              onFocus={() => logoTweenRef.current?.restart()}
            >
              <span className="pill-nav__brand-mark" ref={logoMarkRef} aria-hidden="true">
                {logo}
              </span>
            </Link>

            <nav className="pill-nav__desktop-nav" aria-label={label}>
              {items.map((item, index) => (
                <div
                  className="pill-nav__item pill-nav__entrance"
                  key={item.href}
                >
                  {renderDesktopLink(item, index)}
                </div>
              ))}
            </nav>
          </div>

          <div className="pill-nav__desktop-actions pill-nav__entrance">{desktopActions}</div>

          <button
            className="pill-nav__menu-toggle"
            type="button"
            aria-label={menuLabel}
            aria-expanded={mobileOpen}
            aria-controls={mobileOpen ? generatedId : undefined}
            onClick={() => setMobileOpen((open) => !open)}
          >
            <span className="pill-nav__menu-icon" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </button>
        </div>

        {mobileOpen ? (
          <div
            className="pill-nav__mobile-menu"
            id={generatedId}
            ref={mobileMenuRef}
            role="dialog"
            aria-modal="true"
            aria-label={label}
            tabIndex={-1}
          >
            <nav className="pill-nav__mobile-nav" aria-label={label}>
              {items.map((item) => (
                <NavigationLink
                  key={item.href}
                  item={item}
                  active={isActivePath(pathname, item.href)}
                  onNavigate={closeMobileMenu}
                />
              ))}
            </nav>
            <div className="pill-nav__mobile-actions">{mobileActions}</div>
          </div>
        ) : null}
      </header>
    </>
  );
}

const styles = `
.pill-nav {
  --cl-teal-950: #0a2a2b;
  --cl-cream: #eef5f0;
  --cl-body: rgb(238 245 240 / 70%);
  --cl-meta: rgb(238 245 240 / 60%);
  --cl-mint: #4fd1c5;
  --cl-surface-light: #f7f9f8;
  --cl-text-dark: #0f172a;
  --cl-emerald: #047857;
  --white: var(--cl-surface-light);
  --surface: var(--cl-teal-950);
  --text: var(--cl-text-dark);
  --text-muted: var(--cl-meta);
  --hairline: color-mix(in srgb, var(--cl-cream) 12%, transparent);
  --brand-soft: color-mix(in srgb, var(--cl-cream) 8%, transparent);
  --brand-strong: var(--cl-cream);
  --emerald-600: var(--cl-mint);
  --shadow-focus-glow: 0 0 0 4px color-mix(in srgb, var(--cl-mint) 22%, transparent);
  position: sticky;
  z-index: var(--z-overlay);
  inset-block-start: var(--space-3);
  margin: var(--space-3) auto 0;
  padding-inline: var(--gutter);
  color: var(--cl-cream);
  font-family: var(--font-sans);
}
.pill-nav a::after { display: none; }
.pill-nav__row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  gap: var(--space-4);
  min-block-size: 3.5rem;
  max-inline-size: var(--container-public);
  margin-inline: auto;
  border: 1px solid var(--hairline);
  border-radius: var(--radius-pill);
  padding: 0.375rem 0.5rem 0.375rem 1rem;
  background: var(--cl-teal-950);
  backdrop-filter: blur(12px);
}
.pill-nav__brand-links { display: flex; min-inline-size: 0; align-items: center; gap: 1rem; }
.pill-nav__brand {
  display: inline-flex;
  flex: 0 0 auto;
  align-items: center;
  gap: 0.5rem;
  color: var(--cl-cream);
  font-weight: 700;
  white-space: nowrap;
}
.pill-nav__brand-mark { display: inline-flex; align-items: center; transform-origin: center; }
.pill-nav__brand-name { font-size: 0.95rem; }
.pill-nav__prototype {
  border: 1px solid var(--hairline);
  border-radius: var(--radius-pill);
  padding: 0.125rem 0.4rem;
  color: var(--cl-meta);
  font-size: 0.625rem;
  font-weight: 500;
}
.pill-nav__desktop-nav { display: flex; align-items: center; gap: 0.25rem; }
.pill-nav__item { position: relative; }
.pill-nav__link {
  position: relative;
  isolation: isolate;
  display: inline-flex;
  min-block-size: 2.5rem;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  border-radius: var(--radius-pill);
  padding: 0.5rem 0.875rem;
  background: var(--white);
  color: var(--text);
  font-size: 0.8125rem;
  font-weight: 600;
  line-height: 1.2;
  text-decoration: none;
  white-space: nowrap;
  transition: box-shadow var(--dur-fast) ease;
}
.pill-nav__link:hover,
.pill-nav__link:focus-visible { box-shadow: 0 0 0 2px var(--emerald-600); outline: none; }
.pill-nav__link.is-active:not(:hover, :focus-visible) { background: var(--white); }
.pill-nav__circle {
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
  pointer-events: none;
}
.pill-nav__link-label { position: relative; z-index: 1; }
.pill-nav__desktop-actions { display: flex; align-items: center; gap: 0.5rem; }
.pill-nav__menu-toggle,
.pill-nav__mobile-menu { display: none; }
.pill-nav__mobile-nav { display: grid; gap: 0.375rem; }
.pill-nav__mobile-link {
  display: flex;
  min-block-size: 2.75rem;
  align-items: center;
  border: 1px solid var(--hairline);
  border-radius: var(--radius-pill);
  padding: 0.625rem 1rem;
  background: transparent;
  color: var(--cl-body);
  font-size: 0.9375rem;
  font-weight: 600;
  text-decoration: none;
}
.pill-nav__mobile-link:hover,
.pill-nav__mobile-link.is-active { border-color: var(--emerald-600); color: var(--cl-cream); }
.pill-nav__mobile-actions { display: grid; gap: 0.625rem; padding-block-start: 0.75rem; }
.pill-nav--reduced-motion .pill-nav__circle { display: none; }
@media (max-width: 63.999rem) {
  .pill-nav { margin-block-start: var(--space-2); }
  .pill-nav__row { grid-template-columns: minmax(0, 1fr) auto; min-block-size: 3.5rem; }
  .pill-nav__brand-links { gap: 0; }
  .pill-nav__prototype,
  .pill-nav__desktop-nav,
  .pill-nav__desktop-actions { display: none; }
  .pill-nav__menu-toggle {
    display: grid;
    inline-size: 2.75rem;
    block-size: 2.75rem;
    place-items: center;
    border: 1px solid var(--hairline);
    border-radius: 50%;
    background: var(--cl-teal-950);
    color: var(--cl-cream);
  }
  .pill-nav__menu-toggle:focus-visible { outline: 2px solid var(--emerald-600); outline-offset: 2px; }
  .pill-nav__menu-icon { display: grid; gap: 4px; }
  .pill-nav__menu-icon span { display: block; inline-size: 1.125rem; block-size: 2px; border-radius: 2px; background: currentColor; }
  .pill-nav__mobile-menu {
    position: fixed;
    z-index: calc(var(--z-overlay) - 1);
    inset-block-start: calc(3.5rem + var(--space-3));
    inset-inline: var(--gutter);
    display: grid;
    align-content: start;
    gap: 0.75rem;
    max-block-size: calc(100dvh - 5rem);
    overflow-y: auto;
    border: 1px solid var(--hairline);
    border-radius: 1.25rem;
    padding: 0.875rem;
    background: var(--surface);
    box-shadow: var(--shadow-md);
  }
}
@media (prefers-reduced-motion: reduce) {
  .pill-nav__link,
  .pill-nav__mobile-link { transition-duration: 120ms; }
}
`;
