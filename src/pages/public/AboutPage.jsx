import { Link } from 'react-router-dom';
import { Reveal } from '../../components/marketing/Reveal.jsx';
import { Icon } from '../../components/ui/Icon/Icon.jsx';
import {
  CtaBand,
  GlassCard,
  GlassRingButton,
  MintButton,
  pageScope,
} from '../../components/glass/GlassComponents.jsx';
import { useI18n } from '../../i18n/I18nContext.jsx';
import { LandingImageBandSection } from './Landing/LandingImageBandSection.jsx';
import { LandingRecognitionSection } from './Landing/LandingRecognitionSection.jsx';
import './AboutPage.css';

export default function AboutPage() {
  const { t } = useI18n();
  const titleWords = t('publicPages.about.title').trim().split(/\s+/);
  const accentWord = titleWords.pop();

  return (
    <div className={pageScope('about-page cl-page--about')}>
      <section className="about-hero cl-grain">
        <div className="about-page__inner about-hero__inner">
          <Reveal className="about-hero__content">
            <nav className="about-hero__breadcrumbs" aria-label={t('publicPages.breadcrumbs')}>
              <Link to="/">{t('common.navigation.home')}</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{t('publicPages.about.title')}</span>
            </nav>
            <p className="about-page__kicker">{t('publicPages.about.kicker')}</p>
            <h1 className="about-hero__title">
              {titleWords.length ? `${titleWords.join(' ')} ` : null}
              <span>{accentWord}</span>
            </h1>
            <p className="about-hero__lead">{t('publicPages.about.lead')}</p>
            <div className="about-hero__actions">
              <MintButton to="/citizen/complaints/new">
                {t('landing.closingCta.submit')}
              </MintButton>
              <GlassRingButton to="/features">
                {t('landing.closingCta.features')}
              </GlassRingButton>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="about-page__story" aria-labelledby="about-story-title">
        <div className="about-page__inner">
          <Reveal className="about-page__story-heading">
            <p className="about-page__kicker">{t('publicPages.about.storyKicker')}</p>
            <h2 id="about-story-title">{t('publicPages.about.storyTitle')}</h2>
          </Reveal>
          <div className="about-page__story-grid">
            <Reveal delay={80}>
              <GlassCard as="article" className="about-page__story-card">
                <h3>{t('publicPages.about.missionTitle')}</h3>
                <p>{t('publicPages.about.missionBody')}</p>
              </GlassCard>
            </Reveal>
            <Reveal delay={160}>
              <GlassCard as="article" className="about-page__story-card">
                <h3>{t('publicPages.about.problemTitle')}</h3>
                <p>{t('publicPages.about.problemBody')}</p>
              </GlassCard>
            </Reveal>
          </div>
        </div>
      </section>

      <LandingRecognitionSection />
      <LandingImageBandSection />

      <section className="about-project" aria-labelledby="about-project-title">
        <div className="about-page__inner">
          <Reveal className="about-project__card">
            <div className="about-project__heading">
              <p className="about-page__kicker">{t('publicPages.about.projectKicker')}</p>
              <h2 id="about-project-title">{t('publicPages.about.projectTitle')}</h2>
            </div>
            <dl className="about-project__details">
              {['projectType', 'institution', 'team', 'supervisor', 'year'].map((field) => (
                <div key={field}>
                  <dt>{t(`publicPages.about.fields.${field}`)}</dt>
                  <dd>
                    {field === 'projectType' || field === 'institution'
                      ? t(`publicPages.about.values.${field}`)
                      : t('publicPages.about.replacePlaceholder')}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      <section className="about-limits" aria-labelledby="about-limits-title">
        <div className="about-page__inner">
          <Reveal>
            <GlassCard as="article" className="about-limits__card">
              <span className="about-limits__icon" aria-hidden="true">
                <Icon name="info" size={22} />
              </span>
              <div>
                <h2 id="about-limits-title">{t('publicPages.about.limitsTitle')}</h2>
                <p>{t('publicPages.about.limitsBody')}</p>
              </div>
              <Link to="/transparency" className="about-limits__link">
                {t('publicPages.about.limitsLink')}
                <Icon name="arrow-right" flip />
              </Link>
            </GlassCard>
          </Reveal>
        </div>
      </section>

      <div className="about-page__cta">
        <CtaBand
          eyebrow={t('landing.closingCta.kicker')}
          title={t('landing.closingCta.title')}
          description={t('landing.closingCta.body')}
          primaryLabel={t('landing.closingCta.submit')}
          primaryTo="/citizen/complaints/new"
          secondaryLabel={t('landing.closingCta.features')}
          secondaryTo="/features"
        />
      </div>
    </div>
  );
}
