export type UserRole = 'admin' | 'developer' | 'designer';

export type UserStatus = 'active' | 'inactive' | 'pending';

export type RoleFilter = 'all' | UserRole;

export interface User {
  id: string;
  fullName: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  monthlyRateVnd: number;
  joinedAt: string;
}
