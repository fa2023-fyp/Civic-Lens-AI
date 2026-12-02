import { useState } from 'react';
import { DemoDataBadge } from '../../components/marketing/DemoDataBadge.jsx';
import { Card } from '../../components/ui/Card/Card.jsx';
import { VersionHistoryDrawer } from '../../components/ui/VersionHistoryDrawer/VersionHistoryDrawer.jsx';
import { Button } from '../../components/ui/Button/Button.jsx';
import './AdminPagesShared.css';

export default function AdminUsersPage() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const versions = [{ editor: 'admin', time: 'now', summary: 'Created user' }];
  return (
    <div className="admin-page admin-users">
      <header className="admin-page__header">
        <div className="admin-page__title">
          <h1>Users <DemoDataBadge>Demo data</DemoDataBadge></h1>
        </div>
        <div className="admin-page__actions">
          <Button variant="primary">Add user</Button>
        </div>
      </header>
      <section className="admin-page__section">
        <Card><p>User management placeholder.</p></Card>
      </section>
      <section className="admin-page__section">
        <header className="admin-page__section-header">
          <h2 className="admin-page__section-title">History</h2>
          <Button variant="secondary" onClick={() => setDrawerOpen(true)}>Open history</Button>
        </header>
        <VersionHistoryDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} versions={versions} />
      </section>
    </div>
  );
}
