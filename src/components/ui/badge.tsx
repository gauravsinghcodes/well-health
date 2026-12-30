import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-medium tracking-[0.04em] uppercase transition-colors',
  {
    variants: {
      variant: {
        forest: 'bg-[#132E24] text-[#FAF7F2]',
        citrus: 'bg-[#E06319] text-[#FAF7F2]',
        ivory: 'bg-[#FAF7F2]/92 text-[#132E24] border border-[#132E24]/10',
        sage: 'bg-[#E7EDE6] text-[#132E24]',
        beige: 'bg-[#E6DDD0] text-[#1E2220]',
        outline: 'border border-[#132E24]/20 text-[#132E24]',
      },
    },
    defaultVariants: {
      variant: 'ivory',
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}
