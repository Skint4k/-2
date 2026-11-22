import { Check } from 'lucide-react';
import { useToast } from '../store/toast';

export default function Toasts() {
  const toasts = useToast((s) => s.toasts);
  if (!toasts.length) return null;
  return (
    <div className="pointer-events-none fixed bottom-24 left-1/2 z-[70] flex -translate-x-1/2 flex-col items-center gap-2">
      {toasts.map((t) => (
        <div
          key={t.id}
          className="toast-in flex items-center gap-2.5 rounded-full border hairline bg-ink-850/95 py-2.5 pl-3.5 pr-5 text-[12.5px] font-medium text-cream shadow-card backdrop-blur-md"
        >
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-blush text-ink-900">
            <Check size={12} strokeWidth={3} />
          </span>
          {t.text}
        </div>
      ))}
    </div>
  );
}
