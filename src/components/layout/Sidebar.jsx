import { useAuthStore, useAppStore } from '../../store';

export function Sidebar() {
  const { userRole, toggleRole } = useAuthStore();
  const { activePage, setActivePage, isSidebarOpen, setSidebarOpen } = useAppStore();

  const handleNav = (page) => {
    setActivePage(page);
    setSidebarOpen(false);
  };

  return (
    <>
      <div 
        className={`sidebar-overlay ${isSidebarOpen ? 'open' : ''}`} 
        onClick={() => setSidebarOpen(false)}
      />

      <aside className={`sidebar ${isSidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-logo" style={{ padding: '0 20px 28px' }}>
          <img 
            src="https://companyasset.blob.core.windows.net/assets/zorvynfulllogolight.png" 
            alt="Zorvyn Logo" 
            style={{ height: '28px', width: 'auto', display: 'block', margin: '0 auto' }} 
          />
        </div>

        <nav className="nav-links">
          <div className="nav-label">Overview</div>
          <div 
            className={`nav-item ${activePage === 'dashboard' ? 'active' : ''}`} 
            onClick={() => handleNav('dashboard')}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/>
              <rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>
            </svg>
            Dashboard
          </div>

          <div className="nav-label">Finance</div>
          <div 
            className={`nav-item ${activePage === 'transactions' ? 'active' : ''}`} 
            onClick={() => handleNav('transactions')}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M3 10h18M7 15h1m4 0h1m-7 4h12a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2z"/>
            </svg>
            Transactions
          </div>
          <div 
            className={`nav-item ${activePage === 'insights' ? 'active' : ''}`} 
            onClick={() => handleNav('insights')}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M9 19v-6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2zm0 0V9a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v10m-6 0a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2m0 0V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2z"/>
            </svg>
            Insights
          </div>
        </nav>

        <div className="role-switcher">
          <div className="role-label">Active Role</div>
          <select 
            className="role-select" 
            value={userRole === 'Admin' ? 'admin' : 'viewer'} 
            onChange={toggleRole}
          >
            <option value="admin">Administrator</option>
            <option value="viewer">Viewer</option>
          </select>
          <div className={`role-badge ${userRole === 'Admin' ? 'admin' : 'viewer'}`}>
            ● {userRole === 'Admin' ? 'Admin Access' : 'View Only'}
          </div>
        </div>
      </aside>
    </>
  );
}
