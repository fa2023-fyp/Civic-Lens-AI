import { Link } from 'react-router-dom';
import { Reveal } from '../../components/marketing/Reveal.jsx';
import {
  BentoGrid,
  CtaBand,
  GlassCard,
  IconTile,
  Pill,
  SectionHeader,
  pageScope,
} from '../../components/glass/GlassComponents.jsx';
import { Icon } from '../../components/ui/Icon/Icon.jsx';
import { useScrollSpy } from '../../hooks/useScrollSpy.js';
import { useI18n } from '../../i18n/I18nContext.jsx';
import './HowItWorksPage.css';

const stages = [
  'understand',
  'extract',
  'classify',
  'prioritise',
  'route',
  'related',
  'sla',
  'escalate',
  'verify',
  'audit',
];

const journeyStages = ['understand', 'classify', 'route', 'verify'];
const reviewPoints = ['confidence', 'human', 'audit'];
const roles = ['citizen', 'officer', 'supervisor', 'admin'];
const aiStages = new Set(['classify', 'prioritise', 'route', 'related', 'escalate', 'audit']);

const journeyIcons = {
  understand: 'user',
  classify: 'check-circle',
  route: 'refresh',
  verify: 'check-circle',
};

const roleDetails = {
  citizen: { description: 'verificationSteps.citizen', icon: 'user' },
  officer: { description: 'verificationSteps.officer', icon: 'check-circle' },
  supervisor: { description: 'stages.escalate.body', icon: 'alert-triangle' },
  admin: { description: 'stages.audit.body', icon: 'check-circle' },
};

export default function HowItWorksPage() {
  const { t } = useI18n();
  const sectionIds = stages.map((id) => `how-stage-${id}`);
  const activeId = useScrollSpy(sectionIds);
  const titleWords = t('publicPages.howItWorks.title').trim().split(/\s+/);
  const accentWord = titleWords.pop();

  return (
    <div className={pageScope('how-it-works-page cl-page--how-it-works')}>
      <section className="cl-how-hero cl-grain">
        <div className="cl-how-hero__inner">
          <nav className="cl-how-hero__breadcrumbs" aria-label={t('publicPages.breadcrumbs')}>
            <Link to="/">{t('common.navigation.home')}</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{t('publicPages.howItWorks.title')}</span>
          </nav>
          <p className="cl-how-hero__eyebrow">{t('publicPages.howItWorks.kicker')}</p>
          <h1 className="cl-how-hero__title">
            {titleWords.length ? `${titleWords.join(' ')} ` : null}
            <span>{accentWord}</span>
          </h1>
          <p className="cl-how-hero__lead">{t('publicPages.howItWorks.lead')}</p>
        </div>
      </section>

      <section
        className="cl-how-journey-section"
        aria-labelledby="how-journey-title"
      >
        <h2 id="how-journey-title" className="cl-how-sr-only">
          {t('publicPages.howItWorks.title')}
        </h2>
        <div className="cl-how-journey" role="list">
          {journeyStages.map((id, index) => (
            <Reveal key={id} delay={index * 60} className="cl-how-journey__reveal">
              <GlassCard as="article" className="cl-how-journey__card" role="listitem">
                <span className="cl-how-journey__number" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <IconTile>
                  <Icon name={journeyIcons[id]} size={20} />
                </IconTile>
                <h3>{t(`publicPages.howItWorks.stages.${id}.title`)}</h3>
                <p>{t(`publicPages.howItWorks.stages.${id}.body`)}</p>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </section>

      <section
        className="cl-how-pipeline"
        aria-label={t('publicPages.howItWorks.pipelineLabel')}
      >
        <SectionHeader
          eyebrow={t('publicPages.howItWorks.pipelineLabel')}
          title={t('publicPages.transparency.role.title')}
          description={t('publicPages.transparency.role.body')}
          className="cl-how-pipeline__header"
        />

        <GlassCard className="cl-how-example">
          <div className="cl-how-example__labels">
            <span>{t('publicPages.howItWorks.exampleLabel')}</span>
            <Pill>{t('landing.common.demoData')}</Pill>
          </div>
          <blockquote dir="auto">{t('publicPages.howItWorks.exampleText')}</blockquote>
        </GlassCard>

        <BentoGrid columns={3} className="cl-how-pipeline__grid">
          {stages.map((id, index) => (
            <Reveal key={id} delay={(index % 3) * 60} className="cl-how-stage-reveal">
              <GlassCard
                as="article"
                id={`how-stage-${id}`}
                className={`cl-how-stage${activeId === `how-stage-${id}` ? ' is-active' : ''}${aiStages.has(id) ? ' cl-how-stage--ai' : ''}`}
              >
                <div className="cl-how-stage__topline">
                  <span className="cl-how-stage__number" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3>{t(`publicPages.howItWorks.stages.${id}.title`)}</h3>
                <p>{t(`publicPages.howItWorks.stages.${id}.body`)}</p>
                <div className="cl-how-stage__output">
                  <span>{t('publicPages.howItWorks.exampleLabel')}</span>
                  <strong>{t(`publicPages.howItWorks.stages.${id}.output`)}</strong>
                </div>
              </GlassCard>
            </Reveal>
          ))}
        </BentoGrid>
      </section>

      <section
        className="cl-how-human cl-grain"
        aria-label={t('publicPages.howItWorks.verificationTitle')}
      >
        <div className="cl-how-human__inner">
          <SectionHeader
            eyebrow={t('publicPages.howItWorks.verificationKicker')}
            title={t('publicPages.howItWorks.verificationTitle')}
            className="cl-how-human__header"
          />
          <BentoGrid columns={3} className="cl-how-review-grid">
            {reviewPoints.map((id, index) => (
              <Reveal key={id} delay={index * 60}>
                <GlassCard className={`cl-how-review-card cl-how-review-card--${id}`}>
                  <h3>{t(`publicPages.transparency.${id}.title`)}</h3>
                  <p>{t(`publicPages.transparency.${id}.body`)}</p>
                </GlassCard>
              </Reveal>
            ))}
          </BentoGrid>

          <div className="cl-how-verification" role="list">
            {['officer', 'citizen', 'accepted', 'rejected', 'escalate'].map((id, index) => (
              <Reveal key={id} delay={index * 60} className="cl-how-verification__reveal">
                <div className="cl-how-verification__node" role="listitem">
                  <span aria-hidden="true">
                    <Icon
                      name={
                        id === 'accepted'
                          ? 'check-circle'
                          : id === 'rejected'
                            ? 'refresh'
                            : id === 'escalate'
                              ? 'alert-triangle'
                              : 'user'
                      }
                      size={22}
                    />
                  </span>
                  <strong>{t(`publicPages.howItWorks.verificationSteps.${id}`)}</strong>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="cl-how-roles" aria-label={t('publicPages.transparency.decision.title')}>
        <SectionHeader
          eyebrow={t('publicPages.transparency.decision.kicker')}
          title={t('publicPages.transparency.decision.title')}
          description={t('publicPages.transparency.decision.body')}
          className="cl-how-roles__header"
        />
        <div className="cl-how-roles__grid">
          {roles.map((id, index) => (
            <Reveal key={id} delay={index * 60}>
              <GlassCard className="cl-how-role-card">
                <IconTile>
                  <Icon name={roleDetails[id].icon} size={20} />
                </IconTile>
                <h3>{t(`authPages.roles.${id}`)}</h3>
                <p>{t(`publicPages.howItWorks.${roleDetails[id].description}`)}</p>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </section>

      <div className="cl-how-cta">
        <CtaBand
          eyebrow={t('publicPages.howItWorks.cta.kicker')}
          title={t('publicPages.howItWorks.cta.title')}
          description={t('publicPages.howItWorks.cta.body')}
          primaryLabel={t('publicPages.howItWorks.cta.primary')}
          primaryTo="/transparency"
          secondaryLabel={t('publicPages.howItWorks.cta.secondary')}
          secondaryTo="/citizen/complaints/new"
        />
      </div>
    </div>
  );
}
