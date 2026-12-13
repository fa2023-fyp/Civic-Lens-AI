/* eslint-disable jsx-a11y/no-noninteractive-tabindex */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  FileSearch,
  Gauge,
  Languages,
  Layers3,
  Route,
  ShieldCheck,
  Tags,
  Timer,
} from 'lucide-react';
import { useI18n } from '../../i18n/I18nContext.jsx';
import './WorkflowCoverflow.css';

const stepIcons = {
  understand: Languages,
  extract: Tags,
  classify: Gauge,
  prioritise: Gauge,
  route: Route,
  related: Layers3,
  sla: Timer,
  escalate: ShieldCheck,
  verify: CheckCircle2,
  audit: FileSearch,
};

function clamp(index, length) {
  return Math.max(0, Math.min(length - 1, index));
}

function padStep(index) {
  return String(index + 1).padStart(2, '0');
}

function useReducedMotion() {
  const [reducedMotion, setReducedMotion] = useState(
    () =>
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return undefined;
    }

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = () => setReducedMotion(mediaQuery.matches);
    updatePreference();
    mediaQuery.addEventListener('change', updatePreference);
    return () => mediaQuery.removeEventListener('change', updatePreference);
  }, []);

  return reducedMotion;
}

function WorkflowFallback({ steps, t }) {
  return (
    <div className="cl-coverflow__fallback">
      <ol>
        {steps.map((id, index) => (
          <li key={id}>
            <span>{padStep(index)}</span>
            <h3>{t(`publicPages.howItWorks.stages.${id}.title`)}</h3>
            <p>{t(`publicPages.howItWorks.stages.${id}.body`)}</p>
            <strong>{t(`publicPages.howItWorks.stages.${id}.output`)}</strong>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function WorkflowCoverflow({ stepIds, aiStepIds }) {
  const { t, direction } = useI18n();
  const rootRef = useRef(null);
  const stageRef = useRef(null);
  const cardRefs = useRef([]);
  const pointerStartRef = useRef(null);
  const suppressClickRef = useRef(false);
  const scrollFrameRef = useRef(null);
  const programmaticScrollRef = useRef(false);
  const scrollTimerRef = useRef(null);
  const [active, setActive] = useState(0);
  const [mounted, setMounted] = useState(false);
  const [flatMode, setFlatMode] = useState(
    () =>
      typeof window !== 'undefined' &&
      (window.innerWidth <= 360 ||
        (typeof window.matchMedia === 'function' &&
          window.matchMedia('(prefers-reduced-motion: reduce)').matches)),
  );
  const reducedMotion = useReducedMotion();
  const rtl = direction === 'rtl';
  const length = stepIds.length;

  const steps = useMemo(
    () =>
      stepIds.map((id) => ({
        id,
        title: t(`publicPages.howItWorks.stages.${id}.title`),
        body: t(`publicPages.howItWorks.stages.${id}.body`),
        output: t(`publicPages.howItWorks.stages.${id}.output`),
        ai: aiStepIds.has(id),
      })),
    [aiStepIds, stepIds, t],
  );

  useEffect(() => {
    const root = rootRef.current;
    if (!root || typeof IntersectionObserver === 'undefined') {
      setMounted(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setMounted(true);
          observer.disconnect();
        }
      },
      { rootMargin: '200px 0px' },
    );
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const updateFlatMode = () =>
      setFlatMode(
        window.innerWidth <= 360 ||
          (typeof window.matchMedia === 'function' &&
            window.matchMedia('(prefers-reduced-motion: reduce)').matches),
      );

    updateFlatMode();
    window.addEventListener('resize', updateFlatMode);
    return () => window.removeEventListener('resize', updateFlatMode);
  }, []);

  useEffect(() => {
    if (!flatMode || !mounted) return undefined;
    const stage = stageRef.current;
    const card = cardRefs.current[active];
    if (!stage || !card) return undefined;

    const left = card.offsetLeft - (stage.clientWidth - card.clientWidth) / 2;
    programmaticScrollRef.current = true;
    stage.scrollTo({ left, behavior: reducedMotion ? 'auto' : 'smooth' });
    if (scrollTimerRef.current) clearTimeout(scrollTimerRef.current);
    scrollTimerRef.current = window.setTimeout(
      () => {
        programmaticScrollRef.current = false;
      },
      reducedMotion ? 50 : 700,
    );
    return undefined;
  }, [active, flatMode, mounted, reducedMotion]);

  useEffect(
    () => () => {
      if (scrollFrameRef.current) {
        cancelAnimationFrame(scrollFrameRef.current);
      }
      if (scrollTimerRef.current) {
        clearTimeout(scrollTimerRef.current);
      }
    },
    [],
  );

  const goToStep = useCallback((index) => setActive(clamp(index, length)), [length]);

  const handleStageKeyDown = useCallback(
    (event) => {
      if (event.key === 'Home') {
        event.preventDefault();
        goToStep(0);
      } else if (event.key === 'End') {
        event.preventDefault();
        goToStep(length - 1);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        goToStep(active + (rtl ? -1 : 1));
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        goToStep(active + (rtl ? 1 : -1));
      }
    },
    [active, goToStep, length, rtl],
  );

  const handleScroll = useCallback(() => {
    if (!flatMode || !mounted || programmaticScrollRef.current) return;
    if (scrollFrameRef.current) cancelAnimationFrame(scrollFrameRef.current);
    scrollFrameRef.current = requestAnimationFrame(() => {
      const stage = stageRef.current;
      if (!stage) return;
      const stageCenter = stage.getBoundingClientRect().left + stage.clientWidth / 2;
      let closest = 0;
      let closestDistance = Number.POSITIVE_INFINITY;
      cardRefs.current.forEach((card, index) => {
        if (!card) return;
        const rect = card.getBoundingClientRect();
        const distance = Math.abs(rect.left + rect.width / 2 - stageCenter);
        if (distance < closestDistance) {
          closestDistance = distance;
          closest = index;
        }
      });
      setActive(closest);
    });
  }, [flatMode, mounted]);

  const handlePointerDown = useCallback((event) => {
    if (event.button !== 0) return;
    const stage = stageRef.current;
    if (!stage) return;
    pointerStartRef.current = {
      x: event.clientX,
      y: event.clientY,
      scrollLeft: stage.scrollLeft,
      dragging: false,
      captured: false,
    };
  }, []);

  const handlePointerMove = useCallback(
    (event) => {
      const start = pointerStartRef.current;
      const stage = stageRef.current;
      if (!start || !stage) return;
      const dx = event.clientX - start.x;
      const dy = event.clientY - start.y;
      if (Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy)) {
        start.dragging = true;
        if (!start.captured) {
          stage.setPointerCapture?.(event.pointerId);
          start.captured = true;
        }
      }
      if (flatMode && start.dragging) {
        stage.scrollLeft = start.scrollLeft - dx;
      }
    },
    [flatMode],
  );

  const handlePointerUp = useCallback(
    (event) => {
      const start = pointerStartRef.current;
      const stage = stageRef.current;
      pointerStartRef.current = null;
      if (!start || !stage) return;
      if (start.captured) {
        stage.releasePointerCapture?.(event.pointerId);
      }
      const dx = event.clientX - start.x;
      const dy = event.clientY - start.y;
      if (Math.abs(dx) < 40 || Math.abs(dx) <= Math.abs(dy)) return;

      suppressClickRef.current = true;
      requestAnimationFrame(() => {
        suppressClickRef.current = false;
      });
      const readingDirection = rtl ? -1 : 1;
      goToStep(active + (dx * readingDirection < 0 ? 1 : -1));
    },
    [active, goToStep, rtl],
  );

  const handleCardClick = useCallback(
    (index) => {
      if (suppressClickRef.current) {
        suppressClickRef.current = false;
        return;
      }
      goToStep(index);
    },
    [goToStep],
  );

  if (length < 3) {
    return <WorkflowFallback steps={stepIds} t={t} />;
  }

  const activeStep = steps[active];
  const prevDisabled = active === 0;
  const nextDisabled = active === length - 1;

  return (
    <div
      ref={rootRef}
      className="cl-coverflow cl-grain"
      dir={direction}
      role="region"
      aria-roledescription="carousel"
      aria-label="AI workflow steps"
    >
      <div className="cl-coverflow__glow" aria-hidden="true" />
      {!mounted ? (
        <div className="cl-coverflow__loading" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
      ) : (
        <>
          {/* The focusable stage is the carousel keyboard/pointer interaction surface. */}
          {/* eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions, jsx-a11y/no-noninteractive-tabindex */}
          <div
            ref={stageRef}
            className="cl-coverflow__stage"
            role="application"
            tabIndex={0}
            aria-label="AI workflow steps"
            onKeyDown={handleStageKeyDown}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={() => {
              pointerStartRef.current = null;
            }}
            onScroll={handleScroll}
          >
            {steps.map((step, index) => {
              const distance = index - active;
              const positionClass =
                distance === 0
                  ? 'is-active'
                  : distance > 0
                    ? `cl-coverflow-card--pos-${distance}`
                    : `cl-coverflow-card--neg-${Math.abs(distance)}`;
              const Icon = stepIcons[step.id];
              return (
                // The card is intentionally not focusable; controls and dots provide keyboard access.
                // eslint-disable-next-line jsx-a11y/no-static-element-interactions, jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions
                <article
                  key={step.id}
                  ref={(node) => {
                    cardRefs.current[index] = node;
                  }}
                  className={`cl-coverflow-card ${positionClass} cl-coverflow-card--variant-${index % 3}${step.ai ? ' cl-coverflow-card--ai' : ''}`}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`Step ${index + 1} of ${length}: ${step.title}`}
                  aria-hidden="false"
                  tabIndex={-1}
                  onClick={() => handleCardClick(index)}
                  style={{ '--coverflow-card-index': index }}
                >
                  <div
                    className="cl-coverflow-card__entrance"
                    aria-hidden={distance === 0 ? undefined : true}
                  >
                    <div className="cl-coverflow-card__top">
                      <span className="cl-coverflow-card__number">{padStep(index)}</span>
                      <span className="cl-coverflow-card__icon" aria-hidden="true">
                        <Icon size={22} strokeWidth={1.8} />
                      </span>
                    </div>
                    <div className="cl-coverflow-card__label">
                      <span className="cl-coverflow-card__eyebrow">
                        Step {index + 1} of {length}
                      </span>
                      <h3>{step.title}</h3>
                      <p>{step.body}</p>
                      {step.ai ? (
                        <span className="cl-coverflow-card__badge">AI-suggested</span>
                      ) : null}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="cl-coverflow__controls">
            <button
              type="button"
              className="cl-coverflow__control"
              aria-label="Previous step"
              aria-disabled={prevDisabled}
              disabled={prevDisabled}
              onClick={() => goToStep(active - 1)}
            >
              <ChevronLeft size={20} aria-hidden="true" />
            </button>
            <div className="cl-coverflow__dots" role="group" aria-label="Choose workflow step">
              {steps.map((step, index) => (
                <button
                  key={step.id}
                  type="button"
                  className={`cl-coverflow__dot${index === active ? ' is-active' : ''}`}
                  aria-label={`Go to step ${index + 1}: ${step.title}`}
                  aria-current={index === active ? 'step' : undefined}
                  onClick={() => goToStep(index)}
                >
                  <span aria-hidden="true" />
                </button>
              ))}
            </div>
            <button
              type="button"
              className="cl-coverflow__control"
              aria-label="Next step"
              aria-disabled={nextDisabled}
              disabled={nextDisabled}
              onClick={() => goToStep(active + 1)}
            >
              <ChevronRight size={20} aria-hidden="true" />
            </button>
          </div>

          <div className="cl-coverflow__detail" aria-live="polite" aria-atomic="true">
            <div key={active} className="cl-coverflow__detail-content">
              <div className="cl-coverflow__detail-top">
                <span className="cl-coverflow__detail-number">
                  Step {active + 1} of {length}
                </span>
                {activeStep.ai ? (
                  <span className="cl-coverflow__detail-badge">AI-suggested</span>
                ) : null}
              </div>
              <h3>{activeStep.title}</h3>
              <p>{activeStep.body}</p>
              <div className="cl-coverflow__detail-output">
                <span>{t('publicPages.howItWorks.exampleLabel')}</span>
                <strong>{activeStep.output}</strong>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
