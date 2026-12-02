import { useState } from 'react';
import { DemoDataBadge } from '../../components/marketing/DemoDataBadge.jsx';
import { Card } from '../../components/ui/Card/Card.jsx';
import { VersionHistoryDrawer } from '../../components/ui/VersionHistoryDrawer/VersionHistoryDrawer.jsx';
import { Button } from '../../components/ui/Button/Button.jsx';
import { Input } from '../../components/ui/Input/Input.jsx';
import { Select } from '../../components/ui/Select/Select.jsx';
import './AdminPagesShared.css';

const initialMatrix = [
  { category: 'Sewerage', urgency: 'Critical', response: 2, resolution: 8 },
  { category: 'Sewerage', urgency: 'High', response: 4, resolution: 24 },
  { category: 'Roads', urgency: 'Critical', response: 4, resolution: 12 },
  { category: 'Roads', urgency: 'High', response: 8, resolution: 48 },
  { category: 'Waste', urgency: 'Critical', response: 2, resolution: 12 },
  { category: 'Waste', urgency: 'High', response: 4, resolution: 24 },
];

export default function AdminSlaPoliciesPage() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [matrix, setMatrix] = useState(initialMatrix.map(r => ({ ...r })));
  const [dirty, setDirty] = useState(false);

  function handleChange(index, field, value) {
    const next = [...matrix];
    next[index] = { ...next[index], [field]: value };
    setMatrix(next);
    setDirty(true);
  }

  function resetToDefault() {
    setMatrix(initialMatrix.map(r => ({ ...r })));
    setDirty(false);
  }

  return (
    <div className="admin-page admin-sla">
      <header className="admin-page__header">
        <div className="admin-page__title">
          <h1>SLA policies <DemoDataBadge>Demo data</DemoDataBadge></h1>
        </div>
        <p className="admin-page__description">Editable matrix. Changes apply to new events only.</p>
      </header>
      <section className="admin-page__section">
        <header className="admin-page__section-header">
          <h2 className="admin-page__section-title">Response &amp; resolution matrix</h2>
        </header>
        <div className="admin-page__table-wrapper">
          <table className="admin-page__table">
            <thead>
              <tr>
                <th>Category</th>
                <th>Urgency</th>
                <th className="numeric">Response (h)</th>
                <th className="numeric">Resolution (h)</th>
              </tr>
            </thead>
            <tbody>
              {matrix.map((row, i) => (
                <tr key={i}>
                  <td>
                    <Select
                      value={row.category}
                      onChange={(e) => handleChange(i, 'category', e.target.value)}
                      options={[
                        { value: 'Sewerage', label: 'Sewerage' },
                        { value: 'Roads', label: 'Roads' },
                        { value: 'Waste', label: 'Waste' },
                        { value: 'Water', label: 'Water' },
                      ]}
                    />
                  </td>
                  <td>
                    <Select
                      value={row.urgency}
                      onChange={(e) => handleChange(i, 'urgency', e.target.value)}
                      options={[
                        { value: 'Critical', label: 'Critical' },
                        { value: 'High', label: 'High' },
                        { value: 'Medium', label: 'Medium' },
                        { value: 'Low', label: 'Low' },
                      ]}
                    />
                  </td>
                  <td className="numeric">
                    <Input
                      type="number"
                      min="1"
                      value={row.response}
                      onChange={(e) => handleChange(i, 'response', Number(e.target.value))}
                      className="tabular-nums"
                      style={{ inlineSize: '80px' }}
                    />
                  </td>
                  <td className="numeric">
                    <Input
                      type="number"
                      min="1"
                      value={row.resolution}
                      onChange={(e) => handleChange(i, 'resolution', Number(e.target.value))}
                      className="tabular-nums"
                      style={{ inlineSize: '80px' }}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Button variant="ghost" onClick={resetToDefault} disabled={!dirty}>Reset to default</Button>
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
