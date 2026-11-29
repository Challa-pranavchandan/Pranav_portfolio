type PlaceholderProps = {
  label?: string;
  className?: string;
};

export function Placeholder({ label = "", className = "" }: PlaceholderProps) {
  return (
    <div
      className={`flex items-center justify-center border-2 border-ink bg-surface p-4 text-center ${className}`.trim()}
    >
      {label ? <span className="text-[14px] text-muted">{label}</span> : null}
    </div>
  );
}
