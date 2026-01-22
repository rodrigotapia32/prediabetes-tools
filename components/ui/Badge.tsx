/**
 * Componente Badge para estados (normal, prediabetes, diabetes)
 */

import { InterpretationStatus } from '@/types';
import { cn } from '@/lib/cn';

interface BadgeProps {
  status: InterpretationStatus;
  children: React.ReactNode;
  className?: string;
}

const statusStyles: Record<InterpretationStatus, string> = {
  normal: 'bg-[#51cf66] text-white',
  prediabetes: 'bg-[#ffc107] text-gray-800',
  diabetes: 'bg-[#ff6b6b] text-white',
};

export function Badge({ status, children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-3 py-1 rounded-full text-sm font-medium',
        statusStyles[status],
        className
      )}
    >
      {children}
    </span>
  );
}
