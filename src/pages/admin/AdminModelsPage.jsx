import { useState } from 'react';
import { DemoDataBadge } from '../../components/marketing/DemoDataBadge.jsx';
import { Button } from '../../components/ui/Button/Button.jsx';
import { ConfirmDialog } from '../../components/ui/ConfirmDialog/ConfirmDialog.jsx';
import { Input } from '../../components/ui/Input/Input.jsx';
import './AdminPagesShared.css';

const initialRows = [
  { task: 'language-id', version: 'v1', training: 'td-1', metrics: null, status: 'Active' },
  { task: 'classifier', version: 'v1', training: 'td-1', metrics: null, status: 'Active' },
];

export default function AdminModelsPage() {
  const [rows] = useState(initialRows.map(r => ({ ...r })));
  const [reason, setReason] = useState('');
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [pendingAction, setPendingAction] = useState(null);

  function handleAction(action, row) {
    setPendingAction({ action, row });
    setConfirmOpen(true);
  }

  function confirmAction() {
    // Action would be performed here
    setConfirmOpen(false);
    setPendingAction(null);
    setReason('');
  }

  return (
    <div className="admin-page admin-models">
      <header className="admin-page__header">
        <div className="admin-page__title">
          <h1>Models <DemoDataBadge>Demo data</DemoDataBadge></h1>
        </div>
        <p className="admin-page__description">Model registry. Activate or rollback versions with a reason.</p>
      </header>
      <section className="admin-page__section">
        <div className="admin-page__table-wrapper">
          <table className="admin-page__table">
            <thead>
              <tr>
                <th>Task</th>
                <th>Version</th>
                <th>Training</th>
                <th>Metrics</th>
                <th>Status</th>
                <th style={{ inlineSize: '180px' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={i}>
                  <td>{r.task}</td>
                  <td>{r.version}</td>
                  <td>{r.training}</td>
                  <td>{r.metrics ?? 'TBD after evaluation'}</td>
                  <td>
                    <span className={`status-pill status-pill--${r.status.toLowerCase()}`}>{r.status}</span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => handleAction('activate', r)}
                        disabled={r.status === 'Active'}
                      >
                        Activate
                      </Button>
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => handleAction('rollback', r)}
                        disabled={r.status !== 'Active'}
                      >
                        Rollback
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <ConfirmDialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={confirmAction}
        title={pendingAction?.action === 'activate' ? 'Activate model version?' : 'Rollback model version?'}
        description={
          <>
            <p>Task: {pendingAction?.row.task} — Version: {pendingAction?.row.version}</p>
            <label style={{ display: 'block', marginBlockStart: 'var(--space-3)' }}>
              <span style={{ display: 'block', fontSize: 'var(--text-sm)', fontWeight: 500, marginBlockEnd: 'var(--space-1)' }}>Reason</span>
              <Input
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="Reason for change"
              />
            </label>
          </>
        }
        confirmLabel={pendingAction?.action === 'activate' ? 'Activate' : 'Rollback'}
        cancelLabel="Cancel"
        variant="danger"
      />
    </div>
  );
}
