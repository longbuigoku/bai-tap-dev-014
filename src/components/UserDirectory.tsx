import { type ChangeEvent, useState } from 'react';

import { useFilteredUsers } from '../hooks/useFilteredUsers';
import type { RoleFilter, User } from '../types/user';

import { EmptyState } from './common/EmptyState';
import { SearchInput } from './common/SearchInput';
import { UserCard } from './UserCard';

interface UserDirectoryProps {
  users: readonly User[];
}

const ROLE_FILTER_OPTIONS: ReadonlyArray<{ value: RoleFilter; label: string }> = [
  { value: 'all', label: 'All roles' },
  { value: 'admin', label: 'Admin' },
  { value: 'developer', label: 'Developer' },
  { value: 'designer', label: 'Designer' },
];

export function UserDirectory({ users }: UserDirectoryProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRole, setSelectedRole] = useState<RoleFilter>('all');
  const [isActiveOnly, setIsActiveOnly] = useState(false);

  const { filteredUsers, activeUserCount, hasActiveFilters } = useFilteredUsers({
    users,
    searchQuery,
    selectedRole,
    isActiveOnly,
  });

  const handleSearchChange = (nextQuery: string) => {
    setSearchQuery(nextQuery);
  };

  const handleRoleChange = (role: RoleFilter) => {
    setSelectedRole(role);
  };

  const handleActiveToggle = (event: ChangeEvent<HTMLInputElement>) => {
    setIsActiveOnly(event.target.checked);
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedRole('all');
    setIsActiveOnly(false);
  };

  return (
    <section aria-label="Team directory">
      <div className="directory-toolbar">
        <SearchInput
          id="directory-search"
          label="Search team members by name or email"
          value={searchQuery}
          onChange={handleSearchChange}
          placeholder="Search by name or email..."
        />

        <div className="filter-controls">
          <div className="filter-pills" role="group" aria-label="Filter by role">
            {ROLE_FILTER_OPTIONS.map((option) => {
              const isSelected = selectedRole === option.value;

              return (
                <button
                  key={option.value}
                  type="button"
                  className={`filter-pill ${isSelected ? 'filter-pill--active' : ''}`}
                  aria-pressed={isSelected}
                  onClick={() => handleRoleChange(option.value)}
                >
                  {option.label}
                </button>
              );
            })}
          </div>

          <label className="toggle-label">
            <input
              type="checkbox"
              className="toggle-checkbox"
              checked={isActiveOnly}
              onChange={handleActiveToggle}
            />
            Active only ({activeUserCount})
          </label>
        </div>
      </div>

      {/* Announce filtered result count changes politely for screen readers. */}
      <div className="directory-summary" aria-live="polite">
        <span>
          Showing <strong>{filteredUsers.length}</strong> of <strong>{users.length}</strong> members
        </span>
        {hasActiveFilters && (
          <button type="button" className="btn-secondary" onClick={handleResetFilters}>
            Reset filters
          </button>
        )}
      </div>

      {filteredUsers.length > 0 ? (
        <div className="directory-grid">
          {filteredUsers.map((user) => (
            <UserCard key={user.id} user={user} />
          ))}
        </div>
      ) : (
        <EmptyState
          title="No matching team members"
          description="Try adjusting your search query, role filter, or active status toggle."
          actionLabel="Reset filters"
          onAction={handleResetFilters}
        />
      )}
    </section>
  );
}
