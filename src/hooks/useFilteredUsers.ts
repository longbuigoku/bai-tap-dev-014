import { useMemo } from 'react';

import type { RoleFilter, User } from '../types/user';
import { normalizeSearchText } from '../utils/formatters';

interface UseFilteredUsersParams {
  users: readonly User[];
  searchQuery: string;
  selectedRole: RoleFilter;
  isActiveOnly: boolean;
}

interface UseFilteredUsersResult {
  filteredUsers: User[];
  activeUserCount: number;
  hasActiveFilters: boolean;
}

/**
 * Filters the user directory by normalized query, role, and active status.
 */
export function useFilteredUsers({
  users,
  searchQuery,
  selectedRole,
  isActiveOnly,
}: UseFilteredUsersParams): UseFilteredUsersResult {
  const normalizedQuery = normalizeSearchText(searchQuery);

  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      // Match both accented and unaccented Vietnamese inputs against name or email.
      const matchesQuery =
        normalizedQuery.length === 0 ||
        normalizeSearchText(user.fullName).includes(normalizedQuery) ||
        normalizeSearchText(user.email).includes(normalizedQuery);

      const matchesRole = selectedRole === 'all' || user.role === selectedRole;
      const matchesStatus = !isActiveOnly || user.status === 'active';

      return matchesQuery && matchesRole && matchesStatus;
    });
  }, [users, normalizedQuery, selectedRole, isActiveOnly]);

  const activeUserCount = useMemo(
    () => users.filter((user) => user.status === 'active').length,
    [users],
  );

  const hasActiveFilters = normalizedQuery.length > 0 || selectedRole !== 'all' || isActiveOnly;

  return {
    filteredUsers,
    activeUserCount,
    hasActiveFilters,
  };
}
