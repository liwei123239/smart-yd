type Status = 'online' | 'warning' | 'error' | 'maintenance' | 'critical' | 'success' | 'info' | 'resolved';

const CONFIG: Record<Status, { bg: string; text: string; dot: string; label: string }> = {
  online:      { bg: 'rgba(0,108,73,0.1)',  text: '#006c49', dot: '#006c49', label: 'Online' },
  warning:     { bg: 'rgba(186,26,26,0.1)', text: '#ba1a1a', dot: '#ba1a1a', label: 'Warning' },
  error:       { bg: 'rgba(186,26,26,0.1)', text: '#ba1a1a', dot: '#ba1a1a', label: 'Error' },
  maintenance: { bg: 'rgba(127,79,0,0.1)',  text: '#7f4f00', dot: '#7f4f00', label: 'Maint. Due' },
  critical:    { bg: '#ffdad6',             text: '#93000a', dot: '#ba1a1a', label: 'CRITICAL' },
  success:     { bg: '#6cf8bb',             text: '#00714d', dot: '#006c49', label: 'SUCCESS' },
  info:        { bg: '#e1e2ee',             text: '#424656', dot: '#727687', label: 'INFO' },
  resolved:    { bg: 'transparent',         text: '#424656', dot: '#727687', label: 'Resolved' },
};

interface StatusBadgeProps {
  status: Status;
  label?: string;
  pulse?: boolean;
}

export default function StatusBadge({ status, label, pulse }: StatusBadgeProps) {
  const c = CONFIG[status];
  return (
    <span
      className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full font-bold"
      style={{ background: c.bg, color: c.text, fontSize: 11 }}
    >
      <span
        className={['w-1.5 h-1.5 rounded-full inline-block', pulse ? 'animate-pulse' : ''].join(' ')}
        style={{ background: c.dot }}
      />
      {label ?? c.label}
    </span>
  );
}
