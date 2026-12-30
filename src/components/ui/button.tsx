import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#132E24]/40 focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF7F2] disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98]',
  {
    variants: {
      variant: {
        default: 'bg-[#132E24] text-[#FAF7F2] hover:bg-[#1B3B2F]',
        citrus: 'bg-[#E06319] text-[#FAF7F2] hover:bg-[#C55110]',
        ivory: 'bg-[#FAF7F2] text-[#132E24] hover:bg-[#F3EDE2]',
        outline:
          'border border-[#132E24]/25 bg-transparent text-[#132E24] hover:border-[#132E24] hover:bg-[#132E24] hover:text-[#FAF7F2]',
        outlineIvory:
          'border border-[#FAF7F2]/35 bg-transparent text-[#FAF7F2] hover:border-[#FAF7F2] hover:bg-[#FAF7F2] hover:text-[#132E24]',
        ghost: 'bg-transparent text-[#132E24] hover:bg-[#132E24]/6',
        subtle: 'bg-[#E6DDD0]/60 text-[#132E24] hover:bg-[#E6DDD0]',
      },
      size: {
        sm: 'h-9 px-4 text-xs tracking-wide',
        default: 'h-11 px-6 text-sm',
        lg: 'h-13 px-8 text-[15px]',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  )
);
Button.displayName = 'Button';
