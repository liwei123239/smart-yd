import { useNavigate, useLocation } from 'react-router-dom';
import NavItem from './NavItem';

const NAV_ITEMS = [
  { icon: 'dashboard', label: 'Dashboard', path: '/' },
  { icon: 'inventory_2', label: 'Equipment List', path: '/devices' },
  { icon: 'sensors', label: 'Monitoring', path: '/monitoring' },
  { icon: 'build', label: 'Maintenance', path: '/maintenance' },
  { icon: 'settings', label: 'Settings', path: '/settings' },
];

export default function AppSidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <aside
      className="fixed left-0 top-0 h-full flex flex-col z-50 border-r border-[#c2c6d8] bg-[#faf8ff]"
      style={{ width: 260 }}
    >
      {/* Brand */}
      <div className="p-6">
        <h1
          className="font-bold tracking-tight"
          style={{ fontSize: 24, lineHeight: '32px', letterSpacing: '-0.01em', color: '#0050cb' }}
        >
          Campus Control
        </h1>
        <p style={{ fontSize: 13, color: '#424656', opacity: 0.7, marginTop: 2 }}>
          Infrastructure HQ
        </p>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 space-y-1">
        {NAV_ITEMS.map((item) => (
          <NavItem
            key={item.path}
            icon={item.icon}
            label={item.label}
            active={location.pathname === item.path}
            onClick={() => navigate(item.path)}
          />
        ))}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-[#c2c6d8]">
        <button
          className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-semibold transition-all hover:opacity-90 active:scale-95"
          style={{ background: '#0050cb', color: '#fff', fontSize: 14 }}
        >
          <span className="material-symbols-outlined">add_circle</span>
          Add Device
        </button>

        <div className="mt-4 space-y-1">
          {[
            { icon: 'help', label: 'Support' },
            { icon: 'history', label: 'Logs' },
          ].map(({ icon, label }) => (
            <button
              key={label}
              className="w-full flex items-center gap-3 px-4 py-2 text-[#424656] hover:bg-[#e6e7f4] transition-colors text-left border-0 bg-transparent cursor-pointer"
              style={{ fontSize: 13 }}
            >
              <span className="material-symbols-outlined" style={{ fontSize: 16 }}>{icon}</span>
              {label}
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
}
