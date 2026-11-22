/** Tiny animated equalizer shown on the currently playing track. */
export default function EqBars({ className = '', color = '#E8B6B9' }: { className?: string; color?: string }) {
  return (
    <span className={`inline-flex items-end gap-[2.5px] h-4 ${className}`} aria-hidden="true">
      {[0, 1, 2, 3].map((i) => (
        <span
          key={i}
          className="eq-bar w-[3px] rounded-sm"
          style={{ background: color, height: '100%', animationDelay: `${i * 0.13}s`, animationDuration: `${0.7 + i * 0.11}s` }}
        />
      ))}
    </span>
  );
}
