import { useState } from 'react';
import { DemoDataBadge } from '../../components/marketing/DemoDataBadge.jsx';
import { Drawer } from '../../components/ui/Drawer/Drawer.jsx';
import { Select } from '../../components/ui/Select/Select.jsx';
import './AdminPagesPart2.css';

export default function AdminAuditPage() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedRow, setSelectedRow] = useState(null);

  const rows = [
    { id: 'a1', complaintId: 'C1', actor: 'officer', event: 'override', model: 'v1', language: 'ur', overridden: true },
    { id: 'a2', complaintId: 'C2', actor: 'supervisor', event: 'escalate', model: 'v1', language: 'en', overridden: false },
    { id: 'a3', complaintId: 'C3', actor: 'system', event: 'auto_assign', model: 'v2', language: 'ur', overridden: false },
  ];

  const detailData = {
    a1: [
      { label: 'Complaint ID', ai: 'C1', human: 'C1' },
      { label: 'Original text', ai: 'سیوریج لیک हो रहा ہے', human: 'Sewerage leak reported' },
      { label: 'Category', ai: 'Sewerage (0.92)', human: 'Sewerage' },
      { label: 'Urgency', ai: 'High (0.87)', human: 'High' },
      { label: 'Department', ai: 'Sewerage', human: 'Sewerage' },
      { label: 'Override reason', ai: '—', human: 'Misclassified as Waste' },
      { label: 'Decision', ai: 'Auto', human: 'Human override' },
    ],
    a2: [
      { label: 'Complaint ID', ai: 'C2', human: 'C2' },
      { label: 'Original text', ai: 'پانی کی لیکج', human: 'Water leak' },
      { label: 'Category', ai: 'Water (0.78)', human: 'Water' },
      { label: 'Urgency', ai: 'Critical (0.91)', human: 'Critical' },
      { label: 'Escalation reason', ai: 'SLA breach risk', human: 'SLA breach risk' },
      { label: 'Decision', ai: 'Auto', human: 'Human escalation' },
    ],
    a3: [
      { label: 'Complaint ID', ai: 'C3', human: 'C3' },
      { label: 'Original text', ai: 'کچرے کا ڈمپ', human: 'Garbage dump' },
      { label: 'Category', ai: 'Waste (0.95)', human: 'Waste' },
      { label: 'Urgency', ai: 'Medium (0.72)', human: 'Medium' },
      { label: 'Assignment', ai: 'Waste Dept (0.88)', human: 'Waste Dept' },
      { label: 'Decision', ai: 'Auto', human: 'Auto' },
    ],
  };

  function handleRowClick(row) {
    setSelectedRow(row);
    setDrawerOpen(true);
  }

  const detailRows = selectedRow ? detailData[selectedRow.id] ?? [] : [];

  return (
    <div className="admin-audit">
      <header className="admin-audit__header">
        <div className="admin-audit__title">
          <h1>Audit <DemoDataBadge>Demo data</DemoDataBadge></h1>
        </div>
        <p className="admin-audit__description">Append-only. No edit or delete controls.</p>
      </header>
      <div className="admin-audit__filters">
        <Select
          placeholder="Actor"
          options={[
            { value: '', label: 'All actors' },
            { value: 'officer', label: 'Officer' },
            { value: 'supervisor', label: 'Supervisor' },
            { value: 'system', label: 'System' },
          ]}
        />
        <Select
          placeholder="Event"
          options={[
            { value: '', label: 'All events' },
            { value: 'override', label: 'Override' },
            { value: 'escalate', label: 'Escalate' },
            { value: 'auto_assign', label: 'Auto assign' },
          ]}
        />
        <Select
          placeholder="Model"
          options={[
            { value: '', label: 'All models' },
            { value: 'v1', label: 'v1' },
            { value: 'v2', label: 'v2' },
          ]}
        />
      </div>
      <div className="admin-audit__table-wrapper">
        <table className="admin-audit__table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Complaint</th>
              <th>Actor</th>
              <th>Event</th>
              <th>Model</th>
              <th>Language</th>
              <th>Overridden</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} onClick={() => handleRowClick(r)}>
                <td>{r.id}</td>
                <td>{r.complaintId}</td>
                <td>{r.actor}</td>
                <td>{r.event}</td>
                <td>{r.model}</td>
                <td>{r.language}</td>
                <td>{r.overridden ? 'Yes' : 'No'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="admin-audit__note">Append-only. No edit or delete controls. No names or contacts exported.</p>
      <Drawer open={drawerOpen} onClose={() => { setDrawerOpen(false); setSelectedRow(null); }} title="Audit detail" size="lg">
        <div className="admin-audit__drawer-content">
          {detailRows.map((d, i) => (
            <div key={i} className="admin-audit__kv-row">
              <span className="admin-audit__kv-label">{d.label}</span>
              <span className="admin-audit__kv-value admin-audit__kv-value--ai">AI: {d.ai}</span>
              <span className="admin-audit__kv-value">Human: {d.human}</span>
            </div>
          ))}
          {detailRows.length === 0 && (
            <p style={{ color: 'var(--text-muted)' }}>Select a row to view details.</p>
          )}
        </div>
      </Drawer>
    </div>
  );
}
