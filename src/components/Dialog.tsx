import { useLayoutEffect, type ReactNode } from 'react';
import { X } from 'lucide-react';
import { useEntrance } from '@/lib/gsap';

type DialogProps = {
  title: string;
  onClose: () => void;
  children: ReactNode;
  variant?: 'drawer' | 'panel';
  className?: string;
};

export function Dialog({ title, onClose, children, variant = 'drawer', className = '' }: DialogProps) {
  const ref = useEntrance<HTMLDialogElement>(variant);

  useLayoutEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    dialog.querySelector<HTMLElement>('[data-focus]')?.focus();
    return () => dialog.close();
  }, [ref]);

  return (
    <dialog
      ref={ref}
      aria-label={title}
      className={['dialog', variant, className].join(' ')}
      onCancel={onClose}
      onClick={event => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="dialog-body">
        <button className="circle close" aria-label={'Close ' + title.toLowerCase()} onClick={onClose}>
          <X size={20} />
        </button>
        {children}
      </div>
    </dialog>
  );
}
