import { useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Button,
  IconButton,
  Input,
  Textarea,
  Select,
  Checkbox,
  Radio,
  Switch,
  Card,
  Badge,
  Chip,
  Avatar,
  Divider,
  Kbd,
  Tooltip,
  Menu,
  Popover,
  Modal,
  ConfirmDialog,
  Drawer,
  Toast,
  InlineAlert,
  Spinner,
  Skeleton,
  ProgressBar,
  TopLoadingBar,
  BrandLoader,
  TypingDots,
  EmptyState,
  ErrorState,
  Tabs,
  Accordion,
  Stepper,
  Pagination,
  Breadcrumb,
  DataTable,
  StatusBadge,
  UrgencyBadge,
  SLACountdown,
  AIBadge,
  EntityChips,
  ConfidenceMeter,
  AIRecommendationCard,
} from '@/components/ui';
import { RevealObserver } from '@/components/animations';
import { useTheme } from '@/hooks/useTheme';
import { useLanguage } from '@/hooks/useLanguage';
import { pageScope } from '../../components/glass/GlassComponents.jsx';

function GallerySection({ title, children, subtitle }) {
  return (
    <section className="ui-gallery__section">
      <div className="ui-gallery__section-header">
        <h2>{title}</h2>
        {subtitle && <p className="ui-gallery__subtitle">{subtitle}</p>}
      </div>
      <div className="ui-gallery__section-content">{children}</div>
    </section>
  );
}

function PreviewWrapper({ children, dark, rtl }) {
  return (
    <div
      className={`ui-gallery__preview ${dark ? 'is-dark' : ''} ${rtl ? 'is-rtl' : ''}`}
      dir={rtl ? 'rtl' : 'ltr'}
      data-theme={dark ? 'dark' : 'light'}
    >
      {children}
    </div>
  );
}

export default function UIGallery() {
  const { t } = useTranslation('gallery');
  const { theme, setTheme } = useTheme();
  const { language, setLanguage } = useLanguage();
  const [showToast, setShowToast] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [showDrawer, setShowDrawer] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [toastCount, setToastCount] = useState(0);
  const toastRef = useRef(null);

  useEffect(() => {
    if (showToast) {
      const id = `toast-${++toastCount}`;
      toastRef.current?.show({ id, message: t('gallery.toastMessage'), type: 'info' });
      setShowToast(false);
    }
  }, [showToast, toastCount, t]);

  const columns = [
    { key: 'id', header: t('gallery.tableId'), width: 80 },
    { key: 'title', header: t('gallery.tableTitle') },
    { key: 'status', header: t('gallery.tableStatus'), render: (v) => <StatusBadge status={v} /> },
    { key: 'urgency', header: t('gallery.tableUrgency'), render: (v) => <UrgencyBadge urgency={v} /> },
  ];

  const rows = [
    { id: 'CL-001', title: t('gallery.sampleTitle1'), status: 'in-progress', urgency: 'high' },
    { id: 'CL-002', title: t('gallery.sampleTitle2'), status: 'assigned', urgency: 'medium' },
    { id: 'CL-003', title: t('gallery.sampleTitle3'), status: 'resolved', urgency: 'low' },
    { id: 'CL-004', title: t('gallery.sampleTitle4'), status: 'submitted', urgency: 'critical' },
  ];

  const accordionItems = [
    { id: '1', title: t('gallery.accordion1'), content: t('gallery.accordion1Content') },
    { id: '2', title: t('gallery.accordion2'), content: t('gallery.accordion2Content') },
    { id: '3', title: t('gallery.accordion3'), content: t('gallery.accordion3Content') },
  ];

  const stepperSteps = [
    { id: 'submit', label: t('gallery.stepSubmit') },
    { id: 'review', label: t('gallery.stepReview') },
    { id: 'resolve', label: t('gallery.stepResolve') },
    { id: 'verify', label: t('gallery.stepVerify') },
  ];

  const menuItems = [
    { id: 'edit', label: t('gallery.menuEdit'), icon: '✏️' },
    { id: 'duplicate', label: t('gallery.menuDuplicate'), icon: '📋' },
    { id: 'delete', label: t('gallery.menuDelete'), icon: '🗑️', danger: true },
  ];

  return (
    <div className={pageScope('ui-gallery cl-page--dev-ui')}>
      <header className="ui-gallery__hero">
        <h1>{t('gallery.title')}</h1>
        <p className="ui-gallery__lead">{t('gallery.lead')}</p>
        <div className="ui-gallery__preferences">
          <label>
            <input
              type="checkbox"
              checked={theme === 'dark'}
              onChange={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            />
            {t('gallery.darkMode')}
          </label>
          <label>
            <input
              type="checkbox"
              checked={language === 'ur'}
              onChange={() => setLanguage(language === 'ur' ? 'en' : 'ur')}
            />
            {t('gallery.rtlMode')}
          </label>
        </div>
      </header>

      <div className="ui-gallery__content">
        <GallerySection title={t('gallery.buttonsTitle')}>
          <PreviewWrapper dark={false} rtl={false}>
            <div className="ui-gallery__row">
              <Button variant="primary">{t('gallery.btnPrimary')}</Button>
              <Button variant="secondary">{t('gallery.btnSecondary')}</Button>
              <Button variant="ghost">{t('gallery.btnGhost')}</Button>
              <Button variant="destructive">{t('gallery.btnDestructive')}</Button>
            </div>
            <div className="ui-gallery__row">
              <Button variant="primary" size="sm">{t('gallery.btnSmall')}</Button>
              <Button variant="primary" size="lg">{t('gallery.btnLarge')}</Button>
              <Button variant="primary" disabled>{t('gallery.btnDisabled')}</Button>
              <Button variant="primary" loading>{t('gallery.btnLoading')}</Button>
            </div>
            <div className="ui-gallery__row">
              <IconButton aria-label={t('gallery.iconButtonLabel')} icon="⚙️" />
              <IconButton aria-label={t('gallery.iconButtonLabel')} icon="🔔" variant="ghost" />
              <IconButton aria-label={t('gallery.iconButtonLabel')} icon="❌" variant="destructive" />
            </div>
          </PreviewWrapper>
          <PreviewWrapper dark={true} rtl={false}>
            <div className="ui-gallery__row">
              <Button variant="primary">{t('gallery.btnPrimary')}</Button>
              <Button variant="secondary">{t('gallery.btnSecondary')}</Button>
              <Button variant="ghost">{t('gallery.btnGhost')}</Button>
              <Button variant="destructive">{t('gallery.btnDestructive')}</Button>
            </div>
          </PreviewWrapper>
          <PreviewWrapper dark={false} rtl={true}>
            <div className="ui-gallery__row">
              <Button variant="primary">{t('gallery.btnPrimary')}</Button>
              <Button variant="secondary">{t('gallery.btnSecondary')}</Button>
            </div>
          </PreviewWrapper>
        </GallerySection>

        <GallerySection title={t('gallery.formsTitle')}>
          <PreviewWrapper dark={false} rtl={false}>
            <div className="ui-gallery__form-grid">
              <div>
                <label className="ui-gallery__label">{t('gallery.inputLabel')}</label>
                <Input placeholder={t('gallery.inputPlaceholder')} />
              </div>
              <div>
                <label className="ui-gallery__label">{t('gallery.inputErrorLabel')}</label>
                <Input value={t('gallery.inputErrorValue')} error />
              </div>
              <div>
                <label className="ui-gallery__label">{t('gallery.textareaLabel')}</label>
                <Textarea placeholder={t('gallery.textareaPlaceholder')} rows={3} />
              </div>
              <div>
                <label className="ui-gallery__label">{t('gallery.selectLabel')}</label>
                <Select
                  options={[
                    { value: '1', label: t('gallery.option1') },
                    { value: '2', label: t('gallery.option2') },
                    { value: '3', label: t('gallery.option3') },
                  ]}
                  placeholder={t('gallery.selectPlaceholder')}
                />
              </div>
              <div className="ui-gallery__checkbox-row">
                <Checkbox label={t('gallery.checkboxLabel')} />
              </div>
              <div className="ui-gallery__checkbox-row">
                <Radio name="gallery-radio" value="a" label={t('gallery.radioA')} />
              </div>
              <div className="ui-gallery__checkbox-row">
                <Radio name="gallery-radio" value="b" label={t('gallery.radioB')} />
              </div>
              <div className="ui-gallery__checkbox-row">
                <Switch label={t('gallery.switchLabel')} />
              </div>
            </div>
          </PreviewWrapper>
          <PreviewWrapper dark={true} rtl={false}>
            <div className="ui-gallery__form-grid">
              <div>
                <label className="ui-gallery__label">{t('gallery.inputLabel')}</label>
                <Input placeholder={t('gallery.inputPlaceholder')} />
              </div>
              <div>
                <label className="ui-gallery__label">{t('gallery.selectLabel')}</label>
                <Select
                  options={[
                    { value: '1', label: t('gallery.option1') },
                    { value: '2', label: t('gallery.option2') },
                  ]}
                  placeholder={t('gallery.selectPlaceholder')}
                />
              </div>
              <div className="ui-gallery__checkbox-row">
                <Checkbox label={t('gallery.checkboxLabel')} />
                <Switch label={t('gallery.switchLabel')} />
              </div>
            </div>
          </PreviewWrapper>
          <PreviewWrapper dark={false} rtl={true}>
            <div className="ui-gallery__form-grid">
              <div>
                <label className="ui-gallery__label">{t('gallery.inputLabel')}</label>
                <Input placeholder={t('gallery.inputPlaceholder')} />
              </div>
              <div>
                <label className="ui-gallery__label">{t('gallery.selectLabel')}</label>
                <Select
                  options={[
                    { value: '1', label: t('gallery.option1') },
                    { value: '2', label: t('gallery.option2') },
                  ]}
                  placeholder={t('gallery.selectPlaceholder')}
                />
              </div>
            </div>
          </PreviewWrapper>
        </GallerySection>

        <GallerySection title={t('gallery.cardsTitle')}>
          <PreviewWrapper dark={false} rtl={false}>
            <div className="ui-gallery__cards">
              <Card>
                <h3>{t('gallery.cardDefault')}</h3>
                <p>{t('gallery.cardDefaultBody')}</p>
              </Card>
              <Card variant="outlined">
                <h3>{t('gallery.cardOutlined')}</h3>
                <p>{t('gallery.cardOutlinedBody')}</p>
              </Card>
              <Card variant="elevated">
                <h3>{t('gallery.cardElevated')}</h3>
                <p>{t('gallery.cardElevatedBody')}</p>
              </Card>
              <Card variant="interactive" onClick={() => {}}>
                <h3>{t('gallery.cardInteractive')}</h3>
                <p>{t('gallery.cardInteractiveBody')}</p>
              </Card>
            </div>
          </PreviewWrapper>
          <PreviewWrapper dark={true} rtl={false}>
            <div className="ui-gallery__cards">
              <Card variant="outlined">
                <h3>{t('gallery.cardOutlined')}</h3>
                <p>{t('gallery.cardOutlinedBody')}</p>
              </Card>
              <Card variant="elevated">
                <h3>{t('gallery.cardElevated')}</h3>
                <p>{t('gallery.cardElevatedBody')}</p>
              </Card>
            </div>
          </PreviewWrapper>
        </GallerySection>

        <GallerySection title={t('gallery.badgesTitle')}>
          <PreviewWrapper dark={false} rtl={false}>
            <div className="ui-gallery__row">
              <Badge variant="default">{t('gallery.badgeDefault')}</Badge>
              <Badge variant="success">{t('gallery.badgeSuccess')}</Badge>
              <Badge variant="warning">{t('gallery.badgeWarning')}</Badge>
              <Badge variant="danger">{t('gallery.badgeDanger')}</Badge>
              <Badge variant="info">{t('gallery.badgeInfo')}</Badge>
            </div>
            <div className="ui-gallery__row">
              <StatusBadge status="submitted" />
              <StatusBadge status="assigned" />
              <StatusBadge status="in-progress" />
              <StatusBadge status="resolved" />
              <StatusBadge status="reopened" />
              <StatusBadge status="escalated" />
            </div>
            <div className="ui-gallery__row">
              <UrgencyBadge urgency="low" />
              <UrgencyBadge urgency="medium" />
              <UrgencyBadge urgency="high" />
              <UrgencyBadge urgency="critical" />
            </div>
            <div className="ui-gallery__row">
              <SLACountdown startedAt={new Date(Date.now() - 20 * 60 * 60 * 1000)} dueDate={new Date(Date.now() + 4 * 60 * 60 * 1000)} />
              <SLACountdown state="overdue" dueDate={new Date(Date.now() - 2 * 60 * 60 * 1000)} />
              <SLACountdown state="paused" />
              <SLACountdown state="completed" />
            </div>
          </PreviewWrapper>
          <PreviewWrapper dark={true} rtl={false}>
            <div className="ui-gallery__row">
              <Badge variant="default">{t('gallery.badgeDefault')}</Badge>
              <Badge variant="success">{t('gallery.badgeSuccess')}</Badge>
              <Badge variant="warning">{t('gallery.badgeWarning')}</Badge>
              <Badge variant="danger">{t('gallery.badgeDanger')}</Badge>
            </div>
          </PreviewWrapper>
        </GallerySection>

        <GallerySection title={t('gallery.chipsTitle')}>
          <PreviewWrapper dark={false} rtl={false}>
            <div className="ui-gallery__row">
              <Chip label={t('gallery.chipRemovable')} onRemove={() => {}} />
              <Chip label={t('gallery.chipStatic')} />
              <Chip label={t('gallery.chipSelected')} selected />
              <Chip label={t('gallery.chipDisabled')} disabled />
            </div>
            <div className="ui-gallery__row">
              <EntityChips
                entities={[
                  { label: t('gallery.entityLocation'), type: 'location' },
                  { label: t('gallery.entityDate'), type: 'date' },
                  { label: t('gallery.entityPerson'), type: 'person' },
                  { label: t('gallery.entityOrg'), type: 'organization' },
                ]}
              />
            </div>
          </PreviewWrapper>
        </GallerySection>

        <GallerySection title={t('gallery.avatarsTitle')}>
          <PreviewWrapper dark={false} rtl={false}>
            <div className="ui-gallery__row">
              <Avatar name={t('gallery.avatarName1')} size="sm" />
              <Avatar name={t('gallery.avatarName2')} size="md" />
              <Avatar name={t('gallery.avatarName3')} size="lg" />
              <Avatar name={t('gallery.avatarName4')} size="xl" />
              <Avatar name={t('gallery.avatarName5')} src="https://api.dicebear.com/7.x/avataaars/svg?seed=demo" />
              <Avatar name={t('gallery.avatarName6')} status="online" />
              <Avatar name={t('gallery.avatarName7')} status="busy" />
              <Avatar name={t('gallery.avatarName8')} status="offline" />
            </div>
          </PreviewWrapper>
        </GallerySection>

        <GallerySection title={t('gallery.dividersTitle')}>
          <PreviewWrapper dark={false} rtl={false}>
            <div className="ui-gallery__state-grid">
              <Divider>{t('gallery.dividerDefault')}</Divider>
              <Divider variant="dashed">{t('gallery.dividerDashed')}</Divider>
              <Divider variant="dotted">{t('gallery.dividerDotted')}</Divider>
              <Divider label={t('gallery.dividerWithLabel')} />
              <Divider isVertical style={{ minBlockSize: '4rem' }} />
            </div>
          </PreviewWrapper>
        </GallerySection>

        <GallerySection title={t('gallery.kbdTooltipTitle')}>
          <PreviewWrapper dark={false} rtl={false}>
            <div className="ui-gallery__row">
              <Kbd keys={['Ctrl', 'K']} />
              <Kbd keys={['Cmd', 'Shift', 'P']} />
              <Kbd keys={['Enter']} />
              <Tooltip content={t('gallery.tooltipContent')}>
                <Button variant="ghost">{t('gallery.tooltipTrigger')}</Button>
              </Tooltip>
            </div>
          </PreviewWrapper>
        </GallerySection>

        <GallerySection title={t('gallery.menuPopoverTitle')}>
          <PreviewWrapper dark={false} rtl={false}>
            <div className="ui-gallery__row">
              <Menu items={menuItems} trigger={<Button variant="secondary">{t('gallery.menuTrigger')}</Button>} />
              <Popover content={<div className="ui-gallery__popover-content">{t('gallery.popoverContent')}</div>}>
                <Button variant="ghost">{t('gallery.popoverTrigger')}</Button>
              </Popover>
            </div>
          </PreviewWrapper>
        </GallerySection>

        <GallerySection title={t('gallery.dialogsTitle')}>
          <PreviewWrapper dark={false} rtl={false}>
            <div className="ui-gallery__row">
              <Button variant="secondary" onClick={() => setShowModal(true)}>
                {t('gallery.openModal')}
              </Button>
              <Button variant="ghost" onClick={() => setShowDrawer(true)}>
                {t('gallery.openDrawer')}
              </Button>
              <Button variant="ghost" onClick={() => setShowConfirm(true)}>
                {t('gallery.openConfirm')}
              </Button>
            </div>
          </PreviewWrapper>
          <Modal isOpen={showModal} onClose={() => setShowModal(false)} title={t('gallery.modalTitle')}>
            <p>{t('gallery.modalBody')}</p>
            <div className="ui-gallery__dialog-actions">
              <Button variant="ghost" onClick={() => setShowModal(false)}>{t('gallery.cancel')}</Button>
              <Button variant="primary" onClick={() => setShowModal(false)}>{t('gallery.confirm')}</Button>
            </div>
          </Modal>
          <Drawer isOpen={showDrawer} onClose={() => setShowDrawer(false)} title={t('gallery.drawerTitle')}>
            <p>{t('gallery.drawerBody')}</p>
            <div className="ui-gallery__dialog-actions">
              <Button variant="ghost" onClick={() => setShowDrawer(false)}>{t('gallery.close')}</Button>
            </div>
          </Drawer>
          <ConfirmDialog
            isOpen={showConfirm}
            onClose={() => setShowConfirm(false)}
            onConfirm={() => setShowConfirm(false)}
            title={t('gallery.confirmTitle')}
            message={t('gallery.confirmMessage')}
            confirmText={t('gallery.confirm')}
            cancelText={t('gallery.cancel')}
            variant="destructive"
          />
        </GallerySection>

        <GallerySection title={t('gallery.toastsTitle')}>
          <PreviewWrapper dark={false} rtl={false}>
            <div className="ui-gallery__row">
              <Button variant="secondary" onClick={() => setShowToast(true)}>
                {t('gallery.showToast')}
              </Button>
            </div>
          </PreviewWrapper>
          <Toast.Container ref={toastRef} position="top-end" />
        </GallerySection>

        <GallerySection title={t('gallery.alertsTitle')}>
          <PreviewWrapper dark={false} rtl={false}>
            <div className="ui-gallery__state-grid">
              <InlineAlert variant="info">{t('gallery.alertInfo')}</InlineAlert>
              <InlineAlert variant="success">{t('gallery.alertSuccess')}</InlineAlert>
              <InlineAlert variant="warning">{t('gallery.alertWarning')}</InlineAlert>
              <InlineAlert variant="danger">{t('gallery.alertDanger')}</InlineAlert>
            </div>
          </PreviewWrapper>
        </GallerySection>

        <GallerySection title={t('gallery.loadersTitle')}>
          <PreviewWrapper dark={false} rtl={false}>
            <div className="ui-gallery__loader-grid">
              <div className="ui-gallery__loader-item">
                <Spinner size="sm" />
                <Spinner size="md" />
                <Spinner size="lg" />
              </div>
              <div className="ui-gallery__loader-item">
                <div className="ui-gallery__brand-loader">
                  <BrandLoader />
                </div>
              </div>
              <div className="ui-gallery__loader-item">
                <TypingDots />
              </div>
              <div className="ui-gallery__loader-item">
                <TopLoadingBar progress={0.65} />
              </div>
              <div className="ui-gallery__loader-item">
                <ProgressBar value={65} showLabel />
                <ProgressBar value={100} variant="success" />
                <ProgressBar value={100} variant="warning" indeterminate />
              </div>
            </div>
          </PreviewWrapper>
        </GallerySection>

        <GallerySection title={t('gallery.skeletonsTitle')}>
          <PreviewWrapper dark={false} rtl={false}>
            <div className="ui-gallery__cards">
              <Skeleton variant="text" lines={3} />
              <Skeleton variant="card" />
              <Skeleton variant="avatar" />
              <Skeleton variant="table" rows={3} />
            </div>
          </PreviewWrapper>
        </GallerySection>

        <GallerySection title={t('gallery.emptyErrorTitle')}>
          <PreviewWrapper dark={false} rtl={false}>
            <div className="ui-gallery__cards">
              <EmptyState
                title={t('gallery.emptyTitle')}
                text={t('gallery.emptyBody')}
                action={<Button variant="secondary">{t('gallery.emptyAction')}</Button>}
              />
              <ErrorState
                message={t('gallery.errorMessage')}
                referenceCode="UI-DEMO"
                onRetry={() => showToast(t('gallery.retryExample'), 'info')}
              />
            </div>
          </PreviewWrapper>
          <PreviewWrapper dark={true} rtl={false}>
            <div className="ui-gallery__cards">
              <EmptyState title={t('gallery.emptyTitle')} text={t('gallery.emptyBody')} />
              <ErrorState message={t('gallery.errorMessage')} referenceCode="UI-DEMO" />
            </div>
          </PreviewWrapper>
        </GallerySection>

        <GallerySection title={t('gallery.tabsTitle')}>
          <PreviewWrapper dark={false} rtl={false}>
            <Tabs
              tabs={[
                { id: 'tab1', label: t('gallery.tab1') },
                { id: 'tab2', label: t('gallery.tab2') },
                { id: 'tab3', label: t('gallery.tab3') },
              ]}
              defaultTab="tab1"
              panels={{
                tab1: <p>{t('gallery.tab1Content')}</p>,
                tab2: <p>{t('gallery.tab2Content')}</p>,
                tab3: <p>{t('gallery.tab3Content')}</p>,
              }}
            />
          </PreviewWrapper>
        </GallerySection>

        <GallerySection title={t('gallery.accordionTitle')}>
          <PreviewWrapper dark={false} rtl={false}>
            <Accordion items={accordionItems} allowMultiple />
          </PreviewWrapper>
        </GallerySection>

        <GallerySection title={t('gallery.stepperTitle')}>
          <PreviewWrapper dark={false} rtl={false}>
            <Stepper steps={stepperSteps} currentStep="review" />
          </PreviewWrapper>
        </GallerySection>

        <GallerySection title={t('gallery.paginationTitle')}>
          <PreviewWrapper dark={false} rtl={false}>
            <Pagination total={50} pageSize={10} currentPage={3} onPageChange={() => {}} />
          </PreviewWrapper>
        </GallerySection>

        <GallerySection title={t('gallery.breadcrumbTitle')}>
          <PreviewWrapper dark={false} rtl={false}>
            <Breadcrumb
              items={[
                { label: t('gallery.bcHome'), href: '/' },
                { label: t('gallery.bcDashboard'), href: '/dashboard' },
                { label: t('gallery.bcComplaints'), href: '/complaints' },
                { label: t('gallery.bcDetail') },
              ]}
            />
          </PreviewWrapper>
        </GallerySection>

        <GallerySection title={t('gallery.tableTitle')}>
          <PreviewWrapper dark={false} rtl={false}>
            <DataTable columns={columns} rows={rows} sortable onSort={() => {}} />
          </PreviewWrapper>
          <PreviewWrapper dark={true} rtl={false}>
            <DataTable columns={columns} rows={rows} />
          </PreviewWrapper>
          <PreviewWrapper dark={false} rtl={true}>
            <DataTable columns={columns} rows={rows} />
          </PreviewWrapper>
        </GallerySection>

        <GallerySection title={t('gallery.aiComponentsTitle')}>
          <PreviewWrapper dark={false} rtl={false}>
            <div className="ui-gallery__row">
              <AIBadge />
              <AIBadge variant="recommendation" />
              <AIBadge variant="analysis" />
            </div>
            <div className="ui-gallery__cards">
              <AIRecommendationCard
                title={t('gallery.aiRecTitle')}
                description={t('gallery.aiRecDesc')}
                confidence={0.87}
                reasoning={t('gallery.aiRecReasoning')}
                actions={[
                  { label: t('gallery.aiRecAction1'), variant: 'primary' },
                  { label: t('gallery.aiRecAction2'), variant: 'ghost' },
                ]}
              />
            </div>
            <div className="ui-gallery__row">
              <ConfidenceMeter value={0.87} label={t('gallery.confidenceLabel')} />
              <ConfidenceMeter value={0.42} label={t('gallery.confidenceLabel')} size="sm" />
            </div>
          </PreviewWrapper>
        </GallerySection>
      </div>

      <RevealObserver>
        <footer className="ui-gallery__footer">
          <p>{t('gallery.footer')}</p>
        </footer>
      </RevealObserver>
    </div>
  );
}