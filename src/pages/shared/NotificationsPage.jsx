import { DemoDataBadge } from '../../components/marketing/DemoDataBadge.jsx';
import { Icon } from '../../components/ui/Icon/Icon.jsx';
import '../admin/AdminPagesPart2.css';

const notifications = [
  { id: 'n1', title: 'Complaint assigned', message: 'C-1240 assigned to Sewerage Dept', time: '10:42', unread: true },
  { id: 'n2', title: 'SLA warning', message: 'C-1235 approaching 80% of resolution SLA', time: '10:15', unread: true },
  { id: 'n3', title: 'New comment', message: 'Officer added note on C-1230', time: '09:52', unread: false },
  { id: 'n4', title: 'Escalation triggered', message: 'C-1220 escalated to supervisor', time: '08:30', unread: false },
  { id: 'n5', title: 'Resolution submitted', message: 'C-1215 marked resolved by officer', time: 'Yesterday', unread: false },
];

export default function NotificationsPage() {
  return (
    <div className="notifications-page">
      <header className="notifications-page__header">
        <div className="notifications-page__title">
          <h1>Notifications <DemoDataBadge>Demo data</DemoDataBadge></h1>
        </div>
      </header>
      <div className="notifications-page__list" role="list">
        {notifications.map((n) => (
          <article key={n.id} className={`notifications-page__item${n.unread ? ' notifications-page__item--unread' : ''}`} role="listitem">
            {n.unread && <span className="notifications-page__unread-dot" aria-hidden="true" />}
            <div className="notifications-page__item-content">
              <h3 className="notifications-page__item-title">{n.title}</h3>
              <p className="notifications-page__item-message">{n.message}</p>
              <time className="notifications-page__item-time" dateTime={n.time}>{n.time}</time>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
