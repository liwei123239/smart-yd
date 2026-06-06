const ALERTS = [
  {
    level: 'Critical',
    levelColor: '#ba1a1a',
    dotColor: '#ba1a1a',
    borderColor: 'rgba(186,26,26,0.3)',
    time: '10:24 AM',
    title: 'Elevator 4: Vibration',
    desc: 'Abnormal vibration detected in primary lift motor. Service team dispatched.',
    ping: true,
    resolved: false,
  },
  {
    level: 'Warning',
    levelColor: '#7f4f00',
    dotColor: '#7f4f00',
    borderColor: 'rgba(127,79,0,0.3)',
    time: '09:15 AM',
    title: 'HVAC Filter Clog',
    desc: 'Air flow efficiency dropped below 75% in Library Wing. Maintenance scheduled.',
    ping: false,
    resolved: false,
  },
  {
    level: 'Information',
    levelColor: '#0050cb',
    dotColor: '#0050cb',
    borderColor: 'rgba(0,80,203,0.3)',
    time: '08:02 AM',
    title: 'Backup Generator Test',
    desc: 'Automated weekly diagnostic completed successfully. Systems normal.',
    ping: false,
    resolved: false,
  },
  {
    level: 'Resolved',
    levelColor: '#424656',
    dotColor: '#727687',
    borderColor: 'rgba(114,118,135,0.3)',
    time: 'Yesterday',
    title: 'Network Node 12 Offline',
    desc: 'Connection restored after firmware update. Node back online.',
    ping: false,
    resolved: true,
  },
];

export default function AlertsPanel() {
  return (
    <aside
      className="bg-white rounded-xl border border-[#c2c6d8] flex flex-col sticky"
      style={{ width: 320, top: 88 }}
    >
      {/* Header */}
      <div className="p-4 border-b border-[#c2c6d8] flex items-center justify-between">
        <h3 className="font-semibold flex items-center gap-2" style={{ fontSize: 18 }}>
          <span className="material-symbols-outlined" style={{ color: '#ba1a1a' }}>campaign</span>
          Recent Alerts
        </h3>
        <span
          className="font-bold px-2 py-0.5 rounded-full"
          style={{ fontSize: 10, background: '#ba1a1a', color: '#fff' }}
        >
          3 New
        </span>
      </div>

      {/* Timeline */}
      <div className="p-4 space-y-6 overflow-y-auto custom-scrollbar" style={{ maxHeight: 600 }}>
        {ALERTS.map((a) => (
          <div
            key={a.title}
            className="relative pl-6 border-l-2"
            style={{ borderColor: a.borderColor, opacity: a.resolved ? 0.6 : 1 }}
          >
            {/* Dot */}
            <span
              className="absolute flex items-center justify-center rounded-full"
              style={{
                left: -9, top: 0,
                width: 16, height: 16,
                background: a.dotColor,
              }}
            >
              {a.ping ? (
                <span
                  className="w-2 h-2 bg-white rounded-full animate-ping"
                  style={{ display: 'inline-block' }}
                />
              ) : (
                <span className="w-2 h-2 bg-white rounded-full" style={{ display: 'inline-block' }} />
              )}
            </span>

            <div className="mb-1 flex justify-between">
              <span
                className="uppercase font-bold"
                style={{ fontSize: 10, color: a.levelColor, letterSpacing: '0.05em' }}
              >
                {a.level}
              </span>
              <span style={{ fontSize: 10, color: '#424656' }}>{a.time}</span>
            </div>
            <h4
              className="font-bold"
              style={{
                fontSize: 14,
                color: '#191b24',
                textDecoration: a.resolved ? 'line-through' : 'none',
              }}
            >
              {a.title}
            </h4>
            <p className="mt-1 leading-tight" style={{ fontSize: 13, color: '#424656' }}>
              {a.desc}
            </p>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-[#c2c6d8]">
        <button
          className="w-full py-2 border border-[#c2c6d8] rounded hover:bg-[#e6e7f4] transition-all font-bold"
          style={{ fontSize: 13 }}
        >
          View Alert History
        </button>
      </div>
    </aside>
  );
}
