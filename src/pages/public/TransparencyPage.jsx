import { Link } from 'react-router-dom';
import { Reveal } from '../../components/marketing/Reveal.jsx';
import { Icon } from '../../components/ui/Icon/Icon.jsx';
import {
  CtaBand,
  GlassAccordion,
  GlassRingButton,
  IconTile,
  MintButton,
  Pill,
  pageScope,
} from '../../components/glass/GlassComponents.jsx';
import { useI18n } from '../../i18n/I18nContext.jsx';
import './TransparencyPage.css';

export default function TransparencyPage() {
  const { t } = useI18n();
  const titleWords = t('publicPages.transparency.title').trim().split(/\s+/);
  const accentWord = titleWords.pop();

  const items = [
    'role',
    'doesNot',
    'confidence',
    'human',
    'audit',
    'language',
    'limitations',
    'privacy',
    'modelCard',
  ].map((id) => ({
    id,
    title: t(`publicPages.transparency.${id}.title`),
    content:
      id === 'limitations' ? (
        <ul className="transparency-limitations">
          {['data', 'imbalance', 'semantic', 'location', 'repairs'].map((item) => (
            <li key={item}>
              {t(`publicPages.transparency.limitations.items.${item}`)}
            </li>
          ))}
        </ul>
      ) : (
        <p>{t(`publicPages.transparency.${id}.body`)}</p>
      ),
  }));

  return (
    <div className={pageScope('transparency-page cl-page--transparency')}>
      <section className="transparency-hero cl-grain">
        <div className="transparency-hero__inner">
          <Reveal className="transparency-hero__content">
            <nav className="transparency-hero__breadcrumbs" aria-label={t('publicPages.breadcrumbs')}>
              <Link to="/">{t('common.navigation.home')}</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{t('publicPages.transparency.title')}</span>
            </nav>
            <p className="transparency-hero__kicker">{t('publicPages.transparency.kicker')}</p>
            <h1 className="transparency-hero__title">
              {titleWords.length ? `${titleWords.join(' ')} ` : null}
              <span>{accentWord}</span>
            </h1>
            <p className="transparency-hero__lead">{t('publicPages.transparency.lead')}</p>
            <div className="transparency-hero__actions">
              <MintButton to="/citizen/complaints/new">
                {t('landing.hero.primaryCta')}
              </MintButton>
              <GlassRingButton to="/how-it-works">
                {t('routes.pages.howItWorks')}
              </GlassRingButton>
            </div>
          </Reveal>
        </div>
      </section>

      <section
        className="transparency-decision cl-grain"
        aria-labelledby="transparency-decision-title"
      >
        <div className="transparency-decision__inner">
          <Reveal className="transparency-decision__copy">
            <p>{t('publicPages.transparency.decision.kicker')}</p>
            <h2 id="transparency-decision-title">{t('publicPages.transparency.decision.title')}</h2>
            <span>{t('publicPages.transparency.decision.body')}</span>
          </Reveal>
          <Reveal className="transparency-decision__seal" delay={80}>
            <IconTile className="transparency-decision__icon">
              <Icon name="shield-check" size={28} />
            </IconTile>
          </Reveal>
        </div>
      </section>

      <section className="transparency-content" aria-label={t('publicPages.transparency.accordionLabel')}>
        <div className="transparency-content__inner">
          <GlassAccordion
            items={items}
            label={t('publicPages.transparency.accordionLabel')}
            allowMultiple
            defaultOpenIds={['role', 'limitations']}
            className="transparency-content__accordion"
          />

          <Reveal className="transparency-synthetic">
            <Pill className="transparency-synthetic__badge">
              {t('publicPages.transparency.synthetic.label')}
            </Pill>
            <div>
              <h2>{t('publicPages.transparency.synthetic.title')}</h2>
              <p>{t('publicPages.transparency.synthetic.body')}</p>
            </div>
          </Reveal>
        </div>
      </section>

      <div className="transparency-cta">
        <CtaBand
          eyebrow={t('publicPages.howItWorks.cta.kicker')}
          title={t('publicPages.howItWorks.cta.title')}
          description={t('publicPages.howItWorks.cta.body')}
          primaryLabel={t('routes.pages.howItWorks')}
          primaryTo="/how-it-works"
          secondaryLabel={t('landing.hero.primaryCta')}
          secondaryTo="/citizen/complaints/new"
        />
      </div>
    </div>
  );
}
