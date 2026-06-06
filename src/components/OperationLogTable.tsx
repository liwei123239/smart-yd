import StatusBadge from './StatusBadge';

const LOGS = [
  {
    ts: '2023-10-24 14:02:11',
    type: 'Motor Overheat',
    desc: 'Thermal sensor triggered Level 2 Alert in Main Drive.',
    status: 'critical' as const,
  },
  {
    ts: '2023-10-24 13:45:00',
    type: 'Self-Test Run',
    desc: 'Routine daily system diagnostic initiated automatically.',
    status: 'success' as const,
  },
  {
    ts: '2023-10-24 09:12:44',
    type: 'Maintenance Login',
    desc: 'ID: 4492 (Tech-S) accessed control interface remotely.',
    status: 'info' as const,
  },
];

export default function OperationLogTable() {
  return (
    <div
      className="rounded-xl overflow-hidden"
      style={{
        background: 'rgba(46,48,58,0.06)',
        backdropFilter: 'blur(8px)',
        border: '1px solid rgba(114,118,135,0.2)',
      }}
    >
      <div
        className="p-4 border-b border-[#c2c6d8] flex justify-between items-center"
        style={{ background: 'rgba(242,243,255,0.5)' }}
      >
        <h4 className="font-semibold" style={{ fontSize: 18 }}>Operation Log</h4>
        <button className="flex items-center gap-1 font-bold" style={{ fontSize: 12, color: '#0050cb' }}>
          VIEW ALL
          <span className="material-symbols-outlined" style={{ fontSize: 14 }}>open_in_new</span>
        </button>
      </div>

      <table className="w-full text-left" style={{ fontSize: 13 }}>
        <thead style={{ background: 'rgba(236,237,250,0.6)' }}>
          <tr>
            {['TIMESTAMP', 'EVENT TYPE', 'DESCRIPTION', 'STATUS'].map((h) => (
              <th
                key={h}
                className="p-4 uppercase tracking-widest font-bold"
                style={{ fontSize: 11, color: '#424656', letterSpacing: '0.05em' }}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {LOGS.map((log, i) => (
            <tr
              key={i}
              className="border-t border-[#c2c6d8]/30 hover:bg-[#e6e7f4]/40 transition-colors"
            >
              <td className="p-4" style={{ fontFamily: 'JetBrains Mono', fontSize: 12, letterSpacing: '0.02em' }}>
                {log.ts}
              </td>
              <td className="p-4 font-semibold">{log.type}</td>
              <td className="p-4" style={{ color: '#424656' }}>{log.desc}</td>
              <td className="p-4">
                <StatusBadge status={log.status} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
