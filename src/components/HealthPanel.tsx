const R = 58;
const CIRCUMFERENCE = 2 * Math.PI * R;

interface HealthPanelProps {
  percent: number;
  grade: string;
  installDate: string;
  lastService: string;
  nextService: string;
}

export default function HealthPanel({
  percent, grade, installDate, lastService, nextService,
}: HealthPanelProps) {
  const offset = CIRCUMFERENCE * (1 - percent / 100);

  return (
    <div
      className="p-6 rounded-xl"
      style={{
        background: 'rgba(46,48,58,0.06)',
        backdropFilter: 'blur(8px)',
        border: '1px solid rgba(114,118,135,0.2)',
      }}
    >
      <h4 className="font-semibold mb-6" style={{ fontSize: 18 }}>Health &amp; Maintenance</h4>

      {/* Circular progress */}
      <div className="flex flex-col items-center mb-8">
        <div className="relative flex items-center justify-center" style={{ width: 128, height: 128 }}>
          <svg className="w-full h-full" style={{ transform: 'rotate(-90deg)' }}>
            <circle
              cx="64" cy="64" r={R}
              fill="transparent"
              stroke="#ecedfa"
              strokeWidth="8"
            />
            <circle
              cx="64" cy="64" r={R}
              fill="transparent"
              stroke="#7f4f00"
              strokeWidth="8"
              strokeDasharray={CIRCUMFERENCE}
              strokeDashoffset={offset}
              strokeLinecap="round"
              style={{ transition: 'stroke-dashoffset 1s ease' }}
            />
          </svg>
          <div className="absolute flex flex-col items-center">
            <span className="font-black" style={{ fontSize: 24, color: '#191b24' }}>{percent}%</span>
            <span className="uppercase font-bold" style={{ fontSize: 9, color: '#424656', letterSpacing: '0.05em' }}>
              {grade}
            </span>
          </div>
        </div>
      </div>

      {/* Key-value info */}
      <div className="space-y-4">
        {[
          { key: 'Install Date',  val: installDate,  color: '#191b24' },
          { key: 'Last Service',  val: lastService,  color: '#191b24' },
          { key: 'Next Service',  val: nextService,  color: '#7f4f00' },
        ].map(({ key, val, color }) => (
          <div key={key} className="flex justify-between items-center py-2 border-b border-[#c2c6d8]/30">
            <span style={{ fontSize: 12, color: '#424656' }}>{key}</span>
            <span className="font-semibold" style={{ fontSize: 14, color }}>{val}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
