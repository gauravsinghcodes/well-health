import { Check, X } from 'lucide-react';
import { useStore, type ToastMessage } from '@/context/StoreContext';
import { useEntrance } from '@/lib/gsap';

function Toast({ toast }: { toast: ToastMessage }) {
  const ref = useEntrance<HTMLDivElement>();
  const { dismissToast } = useStore();
  return (
    <div ref={ref} className="toast">
      <Check size={17} />
      <div>{toast.title}<small>{toast.subtitle}</small></div>
      <button className="icon" onClick={() => dismissToast(toast.id)} aria-label="Dismiss notification"><X size={16} /></button>
    </div>
  );
}

export function ToastStack() {
  const { toasts } = useStore();
  return <div aria-live="polite" className="toasts">{toasts.map(t => <Toast key={t.id} toast={t} />)}</div>;
}
