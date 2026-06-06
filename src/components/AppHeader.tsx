import { useNavigate, useLocation } from 'react-router-dom';

const TABS = [
  { label: 'Overview', path: '/' },
  { label: 'Live Feed', path: '/devices' },
  { label: 'Reports', path: '/reports' },
];

export default function AppHeader() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <header
      className="fixed top-0 right-0 z-40 flex justify-between items-center border-b border-[#c2c6d8] bg-[#faf8ff]"
      style={{
        left: 260,
        height: 64,
        paddingLeft: 24,
        paddingRight: 24,
      }}
    >
      {/* Left: title + search */}
      <div className="flex items-center gap-8">
        <span
          className="font-black"
          style={{ fontSize: 24, color: '#0050cb', letterSpacing: '-0.01em' }}
        >
          Smart Campus Manager
        </span>

        <div className="relative">
          <span
            className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2"
            style={{ color: '#424656', fontSize: 18 }}
          >
            search
          </span>
          <input
            className="pl-10 pr-4 py-1.5 border-none rounded-full focus:outline-none focus:ring-2 focus:ring-blue-200 transition-all"
            style={{
              background: '#ecedfa',
              fontSize: 13,
              width: 256,
              color: '#191b24',
            }}
            placeholder="Search devices, sensors, alerts..."
          />
        </div>
      </div>

      {/* Center: tabs */}
      <nav className="flex gap-6">
        {TABS.map((tab) => {
          const active = location.pathname === tab.path;
          return (
            <button
              key={tab.path}
              onClick={() => navigate(tab.path)}
              className="border-0 bg-transparent cursor-pointer py-4 transition-colors"
              style={{
                fontSize: 18,
                fontWeight: active ? 700 : 400,
                color: active ? '#0050cb' : '#424656',
                borderBottom: active ? '2px solid #0050cb' : '2px solid transparent',
              }}
            >
              {tab.label}
            </button>
          );
        })}
      </nav>

      {/* Right: icons + user */}
      <div className="flex items-center gap-4">
        <button className="relative p-2 rounded-full hover:bg-[#e6e7f4] transition-colors border-0 bg-transparent cursor-pointer">
          <span className="material-symbols-outlined" style={{ color: '#424656' }}>notifications</span>
          <span
            className="absolute top-2 right-2 w-2 h-2 rounded-full"
            style={{ background: '#ba1a1a' }}
          />
        </button>
        <button className="p-2 rounded-full hover:bg-[#e6e7f4] transition-colors border-0 bg-transparent cursor-pointer">
          <span className="material-symbols-outlined" style={{ color: '#424656' }}>help_outline</span>
        </button>

        <div className="flex items-center gap-3 pl-4 border-l border-[#c2c6d8]">
          <div className="text-right">
            <p style={{ fontSize: 13, fontWeight: 700 }}>Admin Sarah</p>
            <p style={{ fontSize: 10, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#424656' }}>
              Root Access
            </p>
          </div>
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-white"
            style={{ background: '#0050cb', fontSize: 15 }}
          >
            AS
          </div>
        </div>
      </div>
    </header>
  );
}
