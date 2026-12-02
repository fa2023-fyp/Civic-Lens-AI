import { useState } from 'react';
import { DemoDataBadge } from '../../components/marketing/DemoDataBadge.jsx';
import { Card } from '../../components/ui/Card/Card.jsx';
import { VersionHistoryDrawer } from '../../components/ui/VersionHistoryDrawer/VersionHistoryDrawer.jsx';
import { Button } from '../../components/ui/Button/Button.jsx';
import { Input } from '../../components/ui/Input/Input.jsx';
import './AdminPagesShared.css';

const defaultThresholds = {
  spamScore: 0.75,
  duplicateDistance: 100,
  duplicateTimeWindow: 24,
  autoAssignConfidence: 0.85,
  escalationHours: 72,
};

export default function AdminThresholdsPage() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [thresholds, setThresholds] = useState({ ...defaultThresholds });
  const [dirty, setDirty] = useState(false);

  function handleChange(field, value) {
    const numValue = value === '' ? '' : Number(value);
    setThresholds(prev => ({ ...prev, [field]: numValue }));
    setDirty(true);
  }

  function resetToDefault() {
    setThresholds({ ...defaultThresholds });
    setDirty(false);
  }

  const fields = [
    { key: 'spamScore', label: 'Spam score threshold', type: 'number', step: 0.01, min: 0, max: 1 },
    { key: 'duplicateDistance', label: 'Duplicate distance (m)', type: 'number', min: 0 },
    { key: 'duplicateTimeWindow', label: 'Duplicate time window (h)', type: 'number', min: 0 },
    { key: 'autoAssignConfidence', label: 'Auto-assign confidence', type: 'number', step: 0.01, min: 0, max: 1 },
    { key: 'escalationHours', label: 'Escalation hours', type: 'number', min: 0 },
  ];

  return (
    <div className="admin-page admin-thresholds">
      <header className="admin-page__header">
        <div className="admin-page__title">
          <h1>Thresholds <DemoDataBadge>Demo data</DemoDataBadge></h1>
        </div>
        <p className="admin-page__description">Initial values. TBD after experiments. Reset to default available.</p>
      </header>
      <section className="admin-page__section">
        <header className="admin-page__section-header">
          <h2 className="admin-page__section-title">Configuration</h2>
        </header>
        <form className="admin-page__form">
          {fields.map((f) => (
            <div key={f.key} className="admin-page__field" style={{ marginBlockEnd: 'var(--space-4)' }}>
              <label style={{ display: 'block', fontSize: 'var(--text-sm)', fontWeight: 500, marginBlockEnd: 'var(--space-1)' }}>
                {f.label}
              </label>
              <Input
                type={f.type}
                step={f.step}
                min={f.min}
                max={f.max}
                value={thresholds[f.key] ?? ''}
                onChange={(e) => handleChange(f.key, e.target.value)}
                className="tabular-nums"
                style={{ inlineSize: '120px' }}
              />
            </div>
          ))}
          <div style={{ display: 'flex', gap: 'var(--space-3)', flexWrap: 'wrap' }}>
            <Button variant="ghost" onClick={resetToDefault} disabled={!dirty}>Reset to default</Button>
            <Button variant="primary" disabled={!dirty}>Save</Button>
          </div>
        </form>
      </section>
      <section className="admin-page__section">
        <header className="admin-page__section-header">
          <h2 className="admin-page__section-title">History</h2>
          <Button variant="secondary" onClick={() => setDrawerOpen(true)}>Open history</Button>
        </header>
        <VersionHistoryDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} versions={[]} />
      </section>
      {dirty && (
        <div className="admin-page__sticky-bar" role="status" aria-live="polite">
          <span>Unsaved changes</span>
          <Button variant="primary">Save</Button>
        </div>
      )}
    </div>
  );
}
