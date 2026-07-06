import { useState } from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import { Users, GraduationCap, LayoutDashboard, Menu, X, Bell, Search } from 'lucide-react';

const DashboardLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="dashboard-container">
      {/* Mobile Overlay */}
      <div 
        className={`sidebar-overlay ${isSidebarOpen ? 'open' : ''}`}
        onClick={() => setIsSidebarOpen(false)}
      ></div>

      {/* Sidebar */}
      <aside className={`sidebar ${isSidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <div className="sidebar-brand">
            <GraduationCap className="sidebar-brand-icon" size={24} />
            EduDash
          </div>
          <button 
            className="mobile-menu-toggle ml-auto" 
            onClick={() => setIsSidebarOpen(false)}
            style={{ display: isSidebarOpen ? 'block' : '' }}
          >
            <X size={20} />
          </button>
        </div>
        
        <nav className="sidebar-nav">
          <ul>
            <li>
              <NavLink to="/students" className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')} onClick={() => setIsSidebarOpen(false)}>
                <Users size={18} /> Students
              </NavLink>
            </li>
          </ul>
        </nav>
      </aside>
      
      {/* Main Content wrapper */}
      <div className="main-content">
        <header className="top-header">
          <div className="flex items-center gap-4">
            <button 
              className="mobile-menu-toggle"
              onClick={() => setIsSidebarOpen(true)}
            >
              <Menu size={20} />
            </button>
            <div className="relative hidden sm:block w-64">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 text-muted" size={16} />
              <input 
                type="text" 
                placeholder="Quick search..." 
                className="input-field pl-9 py-1 text-sm bg-surface-hover border-transparent focus:border-primary focus:bg-surface" 
              />
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <button className="btn-icon">
              <Bell size={18} />
            </button>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-primary-light flex items-center justify-center text-primary font-bold text-sm">
                A
              </div>
              <span className="text-sm font-medium hidden sm:block">Admin User</span>
            </div>
          </div>
        </header>

        {/* The active page content renders here */}
        <Outlet />
      </div>
    </div>
  );
};

export default DashboardLayout;
