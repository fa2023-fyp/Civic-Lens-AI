import { DemoDataBadge } from '../../components/marketing/DemoDataBadge.jsx';
import { InlineAlert } from '../../components/ui/InlineAlert/InlineAlert.jsx';
import { Badge } from '../../components/ui/Badge/Badge.jsx';
import { Button } from '../../components/ui/Button/Button.jsx';
import { Icon } from '../../components/ui/Icon/Icon.jsx';
import './AdminPagesPart2.css';

const workflows = [
  { id: 'w1', name: 'Complaint triage', status: 'running', lastRun: '2 min ago', runsToday: 147 },
  { id: 'w2', name: 'SLA monitor', status: 'running', lastRun: '5 min ago', runsToday: 288 },
  { id: 'w3', name: 'Escalation engine', status: 'idle', lastRun: '1 hr ago', runsToday: 12 },
  { id: 'w4', name: 'Daily digest', status: 'error', lastRun: 'Yesterday', runsToday: 0 },
];

const deliveryLog = [
  { id: 'd1', channel: 'Email', recipient: 'officer@city.gov', template: 'Assignment', status: 'Delivered', time: '10:42' },
  { id: 'd2', channel: 'SMS', recipient: '+92 300 1234567', template: 'OTP', status: 'Delivered', time: '10:41' },
  { id: 'd3', channel: 'Push', recipient: 'citizen_app_user', template: 'Status update', status: 'Failed', time: '10:39' },
  { id: 'd4', channel: 'Email', recipient: 'supervisor@city.gov', template: 'Escalation', status: 'Delivered', time: '10:35' },
];

const templates = [
  {
    id: 't1',
    name: 'Assignment notification',
    en: 'Your complaint {id} has been assigned to {dept}.',
    ur: 'آپ کی شکایت {id} کو {dept} کو 맡겨 دیا گیا ہے۔',
  },
  {
    id: 't2',
    name: 'Status update',
    en: 'Complaint {id} status changed to {status}.',
    ur: 'شکایت {id} کی حالت {status} ہو گئی ہے۔',
  },
  {
    id: 't3',
    name: 'Escalation alert',
    en: 'Complaint {id} escalated. SLA at risk.',
    ur: 'شکایت {id} کو escalate کیا گیا ہے۔ SLA خطرے میں ہے۔',
  },
];

export default function AdminAutomationPage() {
  return (
    <div className="admin-automation">
      <header className="admin-automation__header">
        <div className="admin-automation__title">
          <h1>Automation <DemoDataBadge>Demo data</DemoDataBadge></h1>
        </div>
        <p className="admin-automation__description">n8n workflows, delivery log, and notification templates.</p>
      </header>
      <InlineAlert tone="warning" className="admin-automation__alert" title="n8n connection degraded">
        <p>Last heartbeat 12 min ago. Some workflows may not trigger. Check n8n instance.</p>
      </InlineAlert>
      <section className="admin-automation__section">
        <h2 style={{ fontSize: 'var(--text-lg)', fontWeight: 600, marginBlockEnd: 'var(--space-3)' }}>Workflows</h2>
        <div className="admin-automation__workflows">
          {workflows.map((w) => (
            <div key={w.id} className="admin-automation__workflow-card">
              <div className="admin-automation__workflow-info">
                <span className="admin-automation__workflow-name">{w.name}</span>
                <div className="admin-automation__workflow-meta">
                  <span className={`admin-automation__status-dot admin-automation__status-dot--${w.status}`} aria-label={`Status: ${w.status}`} />
                  <span>{w.status}</span>
                  <span>Last run: {w.lastRun}</span>
                  <span>Runs today: {w.runsToday}</span>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
                <Button variant="secondary" size="sm">View runs</Button>
                <Button variant="secondary" size="sm">Edit</Button>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="admin-automation__section">
        <h2 style={{ fontSize: 'var(--text-lg)', fontWeight: 600, marginBlockEnd: 'var(--space-3)' }}>Delivery log</h2>
        <div className="admin-automation__delivery-log">
          <table className="admin-automation__delivery-table">
            <thead>
              <tr>
                <th>Channel</th>
                <th>Recipient</th>
                <th>Template</th>
                <th>Status</th>
                <th>Time</th>
              </tr>
            </thead>
            <tbody>
              {deliveryLog.map((d) => (
                <tr key={d.id}>
                  <td><Badge tone={d.channel === 'Email' ? 'info' : d.channel === 'SMS' ? 'success' : 'warning'} size="sm">{d.channel}</Badge></td>
                  <td>{d.recipient}</td>
                  <td>{d.template}</td>
                  <td><Badge tone={d.status === 'Delivered' ? 'success' : 'danger'} size="sm">{d.status}</Badge></td>
                  <td>{d.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <section className="admin-automation__section">
        <h2 style={{ fontSize: 'var(--text-lg)', fontWeight: 600, marginBlockEnd: 'var(--space-3)' }}>Templates</h2>
        <div className="admin-automation__templates">
          {templates.map((t) => (
            <div key={t.id} className="admin-automation__template-card">
              <div className="admin-automation__template-header">
                <h3 className="admin-automation__template-title">{t.name}</h3>
                <Button variant="secondary" size="sm">Edit</Button>
              </div>
              <div className="admin-automation__template-columns">
                <div className="admin-automation__template-column">
                  <label>English</label>
                  <p style={{ margin: 0, fontFamily: 'var(--font-mono, monospace)', fontSize: 'var(--text-sm)', whiteSpace: 'pre-wrap' }}>{t.en}</p>
                </div>
                <div className="admin-automation__template-column">
                  <label>Urdu</label>
                  <p style={{ margin: 0, fontFamily: 'var(--font-urdu, var(--font-sans))', fontSize: 'var(--text-sm)', whiteSpace: 'pre-wrap', direction: 'rtl' }}>{t.ur}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
