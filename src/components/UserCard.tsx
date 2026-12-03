import type { User, UserRole } from '../types/user';
import { formatCurrency, formatJoinDate, getInitials } from '../utils/formatters';

import { StatusBadge } from './common/StatusBadge';

interface UserCardProps {
  user: User;
}

const ROLE_LABELS: Record<UserRole, string> = {
  admin: 'Admin',
  developer: 'Developer',
  designer: 'Designer',
};

export function UserCard({ user }: UserCardProps) {
  const initials = getInitials(user.fullName);

  return (
    <article className="user-card">
      <header className="user-card__header">
        <div className="user-card__identity">
          <div className="user-avatar" aria-hidden="true">
            {initials}
          </div>
          <div>
            <h2 className="user-card__name">{user.fullName}</h2>
            <p className="user-card__email">{user.email}</p>
          </div>
        </div>
        <StatusBadge status={user.status} />
      </header>

      <dl className="user-card__meta">
        <div className="user-card__meta-item">
          <dt>Role</dt>
          <dd>{ROLE_LABELS[user.role]}</dd>
        </div>
        <div className="user-card__meta-item">
          <dt>Monthly Rate</dt>
          <dd>{formatCurrency(user.monthlyRateVnd)}</dd>
        </div>
        <div className="user-card__meta-item">
          <dt>Joined</dt>
          <dd>{formatJoinDate(user.joinedAt)}</dd>
        </div>
      </dl>
    </article>
  );
}
