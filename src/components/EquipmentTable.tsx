import { useNavigate } from 'react-router-dom';
import StatusBadge from './StatusBadge';

const DEVICES = [
  { id: 'CAM-042', name: 'Entrance Camera', type: 'CCTV', location: 'North Gate', status: 'online' as const, pulse: '2 mins ago' },
  { id: 'ELV-004', name: 'Elevator 4', type: 'Vertical Transport', location: 'Building B', status: 'warning' as const, pulse: 'Just now' },
  { id: 'LGT-781', name: 'Pathway LED', type: 'Lighting', location: 'Quad Central', status: 'online' as const, pulse: '15 mins ago' },
  { id: 'SEN-219', name: 'AQI Monitor', type: 'Environment', location: 'Science Wing', status: 'maintenance' as const, pulse: '4 hours ago' },
];

export default function EquipmentTable() {
  const navigate = useNavigate();

  return (
    <section className="bg-white rounded-xl border border-[#c2c6d8] overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-[#c2c6d8] flex justify-between items-center">
        <h3 className="font-semibold" style={{ fontSize: 18 }}>Equipment Inventory</h3>
        <div className="flex gap-2">
          {['filter_list Filter', 'download Export'].map((item) => {
            const [icon, label] = item.split(' ');
            return (
              <button
                key={label}
                className="flex items-center gap-1.5 px-3 py-1 border border-[#c2c6d8] rounded hover:bg-[#e6e7f4] transition-colors"
                style={{ fontSize: 13 }}
              >
                <span className="material-symbols-outlined" style={{ fontSize: 16 }}>{icon}</span>
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead className="bg-[#ecedfa]" style={{ color: '#424656' }}>
            <tr>
              {['Device ID', 'Name', 'Type', 'Location', 'Status', 'Last Pulse', 'Actions'].map((h) => (
                <th
                  key={h}
                  className="px-4 py-3 border-b border-[#c2c6d8] uppercase tracking-widest"
                  style={{ fontSize: 11, letterSpacing: '0.05em', fontWeight: 700, textAlign: h === 'Actions' ? 'right' : 'left' }}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody style={{ fontSize: 13 }}>
            {DEVICES.map((d, i) => (
              <tr
                key={d.id}
                className="hover:bg-blue-50 transition-colors cursor-pointer"
                style={{ background: i % 2 === 1 ? '#fafbff' : undefined }}
                onClick={() => d.id === 'ELV-004' && navigate('/devices/ELV-004')}
              >
                <td className="px-4 py-3" style={{ fontFamily: 'JetBrains Mono', fontSize: 12, letterSpacing: '0.02em' }}>
                  {d.id}
                </td>
                <td className="px-4 py-3 font-semibold">{d.name}</td>
                <td className="px-4 py-3" style={{ color: '#424656' }}>{d.type}</td>
                <td className="px-4 py-3" style={{ color: '#424656' }}>{d.location}</td>
                <td className="px-4 py-3">
                  <StatusBadge status={d.status} pulse={d.status === 'warning'} />
                </td>
                <td className="px-4 py-3" style={{ color: '#424656', fontStyle: 'italic' }}>{d.pulse}</td>
                <td className="px-4 py-3 text-right space-x-1">
                  <button className="p-1 hover:text-[#0050cb] transition-colors border-0 bg-transparent cursor-pointer">
                    <span className="material-symbols-outlined" style={{ fontSize: 16 }}>edit</span>
                  </button>
                  <button
                    className="p-1 hover:text-[#0050cb] transition-colors border-0 bg-transparent cursor-pointer"
                    onClick={(e) => {
                      e.stopPropagation();
                      if (d.id === 'ELV-004') navigate('/devices/ELV-004');
                    }}
                  >
                    <span className="material-symbols-outlined" style={{ fontSize: 16 }}>open_in_new</span>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="p-3 bg-[#ecedfa] flex justify-center">
        <button className="text-[#0050cb] font-bold hover:underline" style={{ fontSize: 13 }}>
          View All 1,248 Devices
        </button>
      </div>
    </section>
  );
}
