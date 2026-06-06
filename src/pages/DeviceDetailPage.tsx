import { useNavigate } from 'react-router-dom';
import TelemetryCard from '../components/TelemetryCard';
import OperationLogTable from '../components/OperationLogTable';
import HealthPanel from '../components/HealthPanel';
import RemoteControlPanel from '../components/RemoteControlPanel';

const TELEMETRY = [
  {
    label: 'Vibration Levels',
    value: '2.4',
    unit: 'mm/s',
    icon: 'waves',
    iconColor: '#0050cb',
    subText: '+15% from baseline',
    subColor: '#ba1a1a',
    subIcon: 'trending_up',
    errorBorder: false,
    bars: [
      { height: '20%', color: 'rgba(0,80,203,0.4)' },
      { height: '35%', color: 'rgba(0,80,203,0.4)' },
      { height: '25%', color: 'rgba(0,80,203,0.4)' },
      { height: '50%', color: 'rgba(0,80,203,0.6)' },
      { height: '40%', color: 'rgba(0,80,203,0.6)' },
      { height: '70%', color: 'rgba(0,80,203,0.8)' },
      { height: '90%', color: '#ba1a1a' },
      { height: '85%', color: '#ba1a1a' },
    ],
  },
  {
    label: 'Current Speed',
    value: '1.5',
    unit: 'm/s',
    icon: 'speed',
    iconColor: '#006c49',
    subText: 'Nominal operating speed',
    subColor: '#4edea3',
    errorBorder: false,
    bars: [
      { height: '60%', color: 'rgba(0,108,73,0.4)' },
      { height: '62%', color: 'rgba(0,108,73,0.4)' },
      { height: '60%', color: 'rgba(0,108,73,0.6)' },
      { height: '61%', color: 'rgba(0,108,73,0.6)' },
      { height: '60%', color: 'rgba(0,108,73,0.8)' },
      { height: '62%', color: 'rgba(0,108,73,0.8)' },
      { height: '60%', color: '#006c49' },
      { height: '60%', color: '#006c49' },
    ],
  },
  {
    label: 'Motor Temp',
    value: '78',
    unit: '°C',
    icon: 'thermostat',
    iconColor: '#ba1a1a',
    subText: 'High threshold exceeded',
    subColor: '#ba1a1a',
    errorBorder: true,
    bars: [
      { height: '60%', color: 'rgba(186,26,26,0.4)' },
      { height: '65%', color: 'rgba(186,26,26,0.4)' },
      { height: '70%', color: 'rgba(186,26,26,0.6)' },
      { height: '75%', color: 'rgba(186,26,26,0.6)' },
      { height: '80%', color: 'rgba(186,26,26,0.8)' },
      { height: '85%', color: 'rgba(186,26,26,0.8)' },
      { height: '92%', color: '#ba1a1a' },
      { height: '95%', color: '#ba1a1a' },
    ],
  },
];

export default function DeviceDetailPage() {
  const navigate = useNavigate();

  return (
    <div>
      {/* Device Header */}
      <section className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 mb-2" style={{ fontSize: 11 }}>
            <button
              className="hover:text-[#0050cb] transition-colors border-0 bg-transparent cursor-pointer uppercase font-bold tracking-widest"
              style={{ color: '#424656', letterSpacing: '0.05em' }}
              onClick={() => navigate('/')}
            >
              Devices
            </button>
            <span className="material-symbols-outlined" style={{ fontSize: 12, color: '#424656' }}>
              chevron_right
            </span>
            <span className="uppercase font-bold tracking-widest" style={{ color: '#424656', letterSpacing: '0.05em' }}>
              Vertical Transit
            </span>
          </nav>

          {/* Title + status badge */}
          <div className="flex items-center gap-4 flex-wrap">
            <h1 className="font-bold" style={{ fontSize: 36, lineHeight: '44px', letterSpacing: '-0.02em', color: '#191b24' }}>
              Elevator 4 - Building B
            </h1>
            <span
              className="animate-pulse-red px-3 py-1 rounded-full font-bold flex items-center gap-1 border"
              style={{
                background: '#ffdad6',
                color: '#93000a',
                fontSize: 12,
                borderColor: 'rgba(186,26,26,0.2)',
              }}
            >
              <span className="material-symbols-outlined" style={{ fontSize: 14 }}>warning</span>
              WARNING
            </span>
          </div>

          {/* Meta */}
          <div className="flex gap-6 mt-3" style={{ color: '#424656' }}>
            <div className="flex items-center gap-1.5" style={{ fontSize: 13 }}>
              <span className="material-symbols-outlined" style={{ fontSize: 16 }}>fingerprint</span>
              ID: E-B4-0922
            </div>
            <div className="flex items-center gap-1.5" style={{ fontSize: 13 }}>
              <span className="material-symbols-outlined" style={{ fontSize: 16 }}>location_on</span>
              Engineering Wing, Fl 0
            </div>
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex gap-3">
          <button
            className="px-4 py-2 border border-[#c2c6d8] rounded-xl flex items-center gap-2 hover:bg-[#e6e7f4] transition-all"
            style={{ fontSize: 14, color: '#191b24' }}
          >
            <span className="material-symbols-outlined" style={{ fontSize: 18 }}>description</span>
            Technical Manual
          </button>
          <button
            className="px-4 py-2 rounded-xl flex items-center gap-2 hover:opacity-90 transition-all"
            style={{ background: '#0050cb', color: '#fff', fontSize: 14, border: 'none' }}
          >
            <span className="material-symbols-outlined" style={{ fontSize: 18 }}>edit</span>
            Modify Details
          </button>
        </div>
      </section>

      {/* Bento Grid */}
      <div className="grid gap-6" style={{ gridTemplateColumns: 'repeat(12, 1fr)' }}>
        {/* Left: telemetry + log (col 1–8) */}
        <div className="space-y-6" style={{ gridColumn: 'span 8' }}>
          <div className="grid grid-cols-3 gap-6">
            {TELEMETRY.map((t) => <TelemetryCard key={t.label} {...t} />)}
          </div>
          <OperationLogTable />
        </div>

        {/* Right: health + controls (col 9–12) */}
        <div className="space-y-6" style={{ gridColumn: 'span 4' }}>
          <HealthPanel
            percent={72}
            grade="FAIR"
            installDate="Jan 12, 2021"
            lastService="Sep 05, 2023"
            nextService="Nov 15, 2023"
          />
          <RemoteControlPanel />
        </div>
      </div>
    </div>
  );
}
