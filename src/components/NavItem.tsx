interface NavItemProps {
  icon: string;
  label: string;
  active?: boolean;
  href?: string;
  onClick?: () => void;
}

export default function NavItem({ icon, label, active, onClick }: NavItemProps) {
  return (
    <button
      onClick={onClick}
      className={[
        'w-full flex items-center gap-3 px-4 py-3 text-left transition-colors duration-200 cursor-pointer border-0 bg-transparent',
        active
          ? 'bg-[#6cf8bb] text-[#00714d] border-l-4 border-[#0050cb]'
          : 'text-[#424656] hover:bg-[#e6e7f4]',
      ].join(' ')}
    >
      <span
        className="material-symbols-outlined"
        style={active ? { fontVariationSettings: "'FILL' 1" } : undefined}
      >
        {icon}
      </span>
      <span style={{ fontSize: 14, fontWeight: active ? 600 : 400 }}>{label}</span>
    </button>
  );
}
