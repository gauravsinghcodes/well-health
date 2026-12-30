import { AnimatePresence, motion } from 'motion/react';
import { Check, X } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { cn } from '@/lib/utils';

export function ToastStack() {
  const { toasts, dismissToast } = useStore();

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed bottom-5 right-5 z-[60] flex flex-col gap-2 max-w-[340px] w-[calc(100vw-2.5rem)]"
    >
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto flex items-center gap-3 rounded-2xl border border-[#FAF7F2]/12 bg-[#132E24] px-4 py-3 text-[#FAF7F2] shadow-xl"
          >
            <span
              className={cn(
                'flex h-6 w-6 shrink-0 items-center justify-center rounded-full',
                toast.tone === 'accent' ? 'bg-[#E06319]' : 'bg-[#738A74]'
              )}
            >
              <Check className="h-3.5 w-3.5 text-[#FAF7F2]" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium leading-tight truncate">{toast.title}</p>
              {toast.subtitle && (
                <p className="text-[11px] text-[#FAF7F2]/70 truncate mt-0.5">{toast.subtitle}</p>
              )}
            </div>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Dismiss notification"
              className="text-[#FAF7F2]/55 hover:text-[#FAF7F2] cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
