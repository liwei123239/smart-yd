interface MetricCardProps {
  label: string;
  value: string;
  icon: string;
  strokeColor: string;
  path: string;
}

export default function MetricCard({ label, value, icon, strokeColor, path }: MetricCardProps) {
  return (
    <div className="bg-white p-4 rounded-xl border border-[#c2c6d8]">
      <div className="flex justify-between mb-4">
        <div>
          <p style={{ fontSize: 13, color: '#424656', fontWeight: 500 }}>{label}</p>
          <p className="font-bold" style={{ fontSize: 24, lineHeight: '32px', color: '#191b24' }}>
            {value}
          </p>
        </div>
        <span className="material-symbols-outlined" style={{ color: '#424656', opacity: 0.4 }}>
          {icon}
        </span>
      </div>
      <div style={{ height: 48, width: '100%' }}>
        <svg className="w-full h-full overflow-visible" viewBox="0 0 100 20">
          <path
            className="sparkline-path"
            d={path}
            fill="none"
            stroke={strokeColor}
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </div>
  );
}
