interface KpiCardProps {
  icon: string;
  iconColor: string;
  value: string;
  label: string;
  badge: string;
  badgeColor: string;
  hoverBorder: string;
}

export default function KpiCard({
  icon, iconColor, value, label, badge, badgeColor, hoverBorder,
}: KpiCardProps) {
  return (
    <div
      className="group p-4 rounded-xl border border-[#c2c6d8] bg-white transition-all duration-200 cursor-default"
      style={{ ['--hover-border' as string]: hoverBorder }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = hoverBorder;
        (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)';
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = '#c2c6d8';
        (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
      }}
    >
      <div className="flex justify-between items-start mb-2">
        <span
          className="material-symbols-outlined p-2 rounded-xl group-hover:scale-110 transition-transform"
          style={{
            color: iconColor,
            background: iconColor + '1a',
            fontSize: 20,
          }}
        >
          {icon}
        </span>
        <span
          className="font-bold rounded-full px-2 py-0.5"
          style={{ fontSize: 10, color: badgeColor, background: badgeColor + '0d' }}
        >
          {badge}
        </span>
      </div>
      <p
        className="uppercase tracking-widest"
        style={{ fontSize: 11, letterSpacing: '0.05em', color: '#424656', fontWeight: 700 }}
      >
        {label}
      </p>
      <p
        className="font-bold mt-1"
        style={{ fontSize: 36, lineHeight: '44px', letterSpacing: '-0.02em', color: '#191b24' }}
      >
        {value}
      </p>
    </div>
  );
}
