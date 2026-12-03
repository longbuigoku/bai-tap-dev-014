import { UserDirectory } from './components/UserDirectory';
import { MOCK_USERS } from './data/mockUsers';

import './App.css';

export default function App() {
  return (
    <main className="app-shell">
      <header className="app-header">
        <p className="app-eyebrow">Vite + React + TypeScript</p>
        <h1 className="app-title">Team Directory</h1>
        <p className="app-subtitle">
          Clean-code demo featuring formatted utilities, sorted imports, zero ESLint warnings, and
          reusable UI components.
        </p>
      </header>

      <UserDirectory users={MOCK_USERS} />
    </main>
  );
}
