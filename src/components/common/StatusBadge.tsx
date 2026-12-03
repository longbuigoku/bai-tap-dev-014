import type { UserStatus } from '../../types/user';

interface StatusBadgeProps {
  status: UserStatus;
}

const STATUS_CONFIG: Record<UserStatus, { label: string; className: string }> = {
  active: { label: 'Active', className: 'status-badge--active' },
  pending: { label: 'Pending', className: 'status-badge--pending' },
  inactive: { label: 'Inactive', className: 'status-badge--inactive' },
};

export function StatusBadge({ status }: StatusBadgeProps) {
  const { label, className } = STATUS_CONFIG[status];

  return <span className={`status-badge ${className}`}>{label}</span>;
}
