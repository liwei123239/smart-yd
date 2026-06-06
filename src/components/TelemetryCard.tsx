interface Bar { height: string; color: string }

interface TelemetryCardProps {
  label: string;
  value: string;
  unit: string;
  icon: string;
  iconColor: string;
  subText: string;
  subColor: string;
  subIcon?: string;
  bars: Bar[];
  errorBorder?: boolean;
}

export default function TelemetryCard({
  label, value, unit, icon, iconColor, subText, subColor, subIcon, bars, errorBorder,
}: TelemetryCardProps) {
  return (
    <div
      className="p-6 rounded-xl flex flex-col justify-between"
      style={{
        background: 'rgba(46,48,58,0.06)',
        backdropFilter: 'blur(8px)',
        border: errorBorder ? '1px solid rgba(186,26,26,0.3)' : '1px solid rgba(114,118,135,0.2)',
        borderLeft: errorBorder ? '4px solid #ba1a1a' : undefined,
      }}
    >
      <div>
        <div className="flex justify-between items-start mb-4">
          <p
            className="uppercase tracking-widest font-bold"
            style={{ fontSize: 11, color: '#424656', letterSpacing: '0.05em' }}
          >
            {label}
          </p>
          <span className="material-symbols-outlined" style={{ color: iconColor }}>
            {icon}
          </span>
        </div>
        <h3 className="font-bold" style={{ fontSize: 36, lineHeight: '44px', letterSpacing: '-0.02em', color: '#191b24' }}>
          {value}{' '}
          <span className="font-normal" style={{ fontSize: 20, color: '#424656' }}>{unit}</span>
        </h3>
        <p className="font-semibold mt-1 flex items-center gap-1" style={{ fontSize: 12, color: subColor }}>
          {subIcon && <span className="material-symbols-outlined" style={{ fontSize: 12 }}>{subIcon}</span>}
          {subText}
        </p>
      </div>

      {/* Bar sparkline */}
      <div
        className="mt-6 flex items-end gap-0.5 rounded overflow-hidden"
        style={{ height: 48, background: '#ecedfa', padding: '0 4px' }}
      >
        {bars.map((b, i) => (
          <div
            key={i}
            className="w-full rounded-t-sm transition-all"
            style={{ height: b.height, background: b.color }}
          />
        ))}
      </div>
    </div>
  );
}
