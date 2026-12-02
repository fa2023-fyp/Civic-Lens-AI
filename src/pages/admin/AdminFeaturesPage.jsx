import { DemoDataBadge } from '../../components/marketing/DemoDataBadge.jsx';
import { Switch } from '../../components/ui/Switch/Switch.jsx';
import './AdminPagesPart2.css';

const features = [
  { id: 'f1', name: 'AI category suggestion', description: 'Suggest complaint category from text.', enabled: true },
  { id: 'f2', name: 'Auto-assign to department', description: 'Route to department based on category.', enabled: true },
  { id: 'f3', name: 'SLA escalation engine', description: 'Escalate when SLA breach is imminent.', enabled: true },
  { id: 'f4', name: 'Duplicate detection', description: 'Flag near-duplicate complaints.', enabled: false },
  { id: 'f5', name: 'Spam scoring', description: 'Score incoming complaints for spam.', enabled: false },
  { id: 'f6', name: 'Multilingual support', description: 'Urdu/English UI and content.', enabled: true },
];

export default function AdminFeaturesPage() {
  return (
    <div className="admin-features">
      <header className="admin-features__header">
        <div className="admin-features__title">
          <h1>Features <DemoDataBadge>Demo data</DemoDataBadge></h1>
        </div>
        <p className="admin-features__description">Optional feature switches (estimate, not proof).</p>
      </header>
      <div className="admin-features__list">
        {features.map((f) => (
          <div key={f.id} className="admin-features__item">
            <div className="admin-features__item-info">
              <span className="admin-features__item-name">{f.name}</span>
              <span className="admin-features__item-desc">{f.description}</span>
            </div>
            <Switch
              className="admin-features__switch"
              checked={f.enabled}
              onChange={() => {}}
              aria-label={f.name}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
