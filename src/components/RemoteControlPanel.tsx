const CONTROLS = [
  { icon: 'emergency_home', label: 'Emergency Stop', variant: 'danger' },
  { icon: 'restart_alt',    label: 'Reset',          variant: 'outline' },
  { icon: 'precision_manufacturing', label: 'Self-Test', variant: 'outline' },
];

export default function RemoteControlPanel() {
  return (
    <div
      className="p-6 rounded-xl"
      style={{
        background: 'rgba(46,48,58,0.06)',
        backdropFilter: 'blur(8px)',
        border: '1px solid rgba(114,118,135,0.2)',
      }}
    >
      <div className="flex items-center gap-2 mb-6">
        <span className="material-symbols-outlined" style={{ color: '#0050cb' }}>terminal</span>
        <h4 className="font-semibold" style={{ fontSize: 18 }}>Remote Controls</h4>
      </div>

      {/* System warning */}
      <div
        className="flex items-start gap-2 p-3 rounded-xl mb-6"
        style={{ background: '#ffdad6', fontSize: 12 }}
      >
        <span className="material-symbols-outlined" style={{ fontSize: 16, color: '#93000a', marginTop: 1 }}>info</span>
        <p style={{ color: '#93000a', lineHeight: '16px' }}>
          System is running in <strong>Degraded Mode</strong> due to thermal warnings. Auto-override is active.
        </p>
      </div>

      <div className="space-y-3">
        {CONTROLS.map(({ icon, label, variant }) => (
          <button
            key={label}
            className="w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
            style={
              variant === 'danger'
                ? { background: '#ba1a1a', color: '#fff', border: 'none' }
                : { background: 'transparent', color: '#191b24', border: '1px solid #c2c6d8' }
            }
            onMouseEnter={(e) => {
              if (variant === 'danger') (e.currentTarget as HTMLElement).style.opacity = '0.9';
              else (e.currentTarget as HTMLElement).style.background = '#e6e7f4';
            }}
            onMouseLeave={(e) => {
              if (variant === 'danger') (e.currentTarget as HTMLElement).style.opacity = '1';
              else (e.currentTarget as HTMLElement).style.background = 'transparent';
            }}
          >
            <span className="material-symbols-outlined">{icon}</span>
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
