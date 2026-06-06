import KpiCard from '../components/KpiCard';
import MetricCard from '../components/MetricCard';
import EquipmentTable from '../components/EquipmentTable';
import AlertsPanel from '../components/AlertsPanel';

const KPI_DATA = [
  { icon: 'hub',          iconColor: '#0050cb', value: '1,248', label: 'Total Devices',    badge: '+4.2%',  badgeColor: '#0050cb', hoverBorder: '#0050cb' },
  { icon: 'check_circle', iconColor: '#006c49', value: '1,180', label: 'Online',           badge: 'Optimal', badgeColor: '#006c49', hoverBorder: '#006c49' },
  { icon: 'warning',      iconColor: '#ba1a1a', value: '12',    label: 'Faulty',           badge: 'Urgent',  badgeColor: '#ba1a1a', hoverBorder: '#ba1a1a' },
  { icon: 'schedule',     iconColor: '#7f4f00', value: '56',    label: 'Maintenance Due',  badge: 'Pending', badgeColor: '#7f4f00', hoverBorder: '#7f4f00' },
];

const METRICS = [
  {
    label: 'HVAC Temperature',
    value: '22.4°C',
    icon: 'thermostat',
    strokeColor: '#0050cb',
    path: 'M0,15 Q10,5 20,12 T40,8 T60,14 T80,4 T100,10',
  },
  {
    label: 'Street Light Power',
    value: '14.8 kW',
    icon: 'lightbulb',
    strokeColor: '#006c49',
    path: 'M0,10 Q15,18 30,10 T60,15 T90,5 T100,12',
  },
  {
    label: 'Water Pump Pressure',
    value: '4.2 Bar',
    icon: 'water_drop',
    strokeColor: '#7f4f00',
    path: 'M0,12 Q10,14 25,8 T50,12 T75,4 T100,8',
  },
];

export default function DashboardPage() {
  return (
    <div className="flex gap-6 min-h-screen">
      {/* Left column */}
      <div className="flex-1 space-y-6" style={{ maxWidth: 'calc(100% - 344px)' }}>

        {/* KPI Cards */}
        <section className="grid grid-cols-4 gap-4">
          {KPI_DATA.map((k) => <KpiCard key={k.label} {...k} />)}
        </section>

        {/* Live Monitoring */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="flex items-center gap-2 font-semibold" style={{ fontSize: 18 }}>
              <span className="material-symbols-outlined" style={{ color: '#0050cb' }}>analytics</span>
              Live Monitoring
            </h2>
            <span className="flex items-center gap-2 uppercase font-bold" style={{ fontSize: 10, color: '#424656' }}>
              <span className="relative inline-block w-2 h-2">
                <span className="absolute inset-0 rounded-full animate-pulse-ring scale-[3]" style={{ background: '#006c49' }} />
                <span className="relative block w-1.5 h-1.5 rounded-full" style={{ background: '#006c49' }} />
              </span>
              Real-time Data Stream
            </span>
          </div>
          <div className="grid grid-cols-3 gap-4">
            {METRICS.map((m) => <MetricCard key={m.label} {...m} />)}
          </div>
        </section>

        {/* Equipment Table */}
        <EquipmentTable />
      </div>

      {/* Right: Alerts Panel */}
      <AlertsPanel />
    </div>
  );
}
