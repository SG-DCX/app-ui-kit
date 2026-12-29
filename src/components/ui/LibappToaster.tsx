import React, { useEffect } from 'react';
import { AlertTriangle, AlertCircle } from 'lucide-react';
import { AppIcon } from '@/components/icons/AppIcon';

const Info = ({ className }: { className?: string }) => <AppIcon name="info" className={className} />;
const CheckCircle2 = ({ className }: { className?: string }) => <AppIcon name="check-circle" className={className} />;

export type ToasterStatus = 'neutral' | 'info' | 'success' | 'warning' | 'danger';

export interface LibappToasterProps extends React.HTMLAttributes<HTMLDivElement> {
  open: boolean;
  message: string;
  status?: ToasterStatus;
  duration?: number;
  onClose: () => void;
  className?: string;
}

export const LibappToaster = React.forwardRef<HTMLDivElement, LibappToasterProps>(function LibappToaster({
  open,
  message,
  status = 'info',
  duration = 5000,
  onClose,
  className = '',
  ...props
}, ref) {
  useEffect(() => {
    if (!open || duration <= 0) return;
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [open, duration, onClose]);

  if (!open) return null;

  const statusConfig: Record<
    ToasterStatus,
    { bg: string; text?: string; Icon: React.ComponentType<{ className?: string }> }
  > = {
    neutral: { bg: 'bg-[var(--toaster-bg-default)]', Icon: Info },
    info: { bg: 'bg-[var(--toaster-bg-info)]', Icon: Info },
    success: { bg: 'bg-[var(--toaster-bg-success)]', Icon: CheckCircle2 },
    // Noir sur orange : 6,8:1. Le blanc n'atteint que 3,1:1, sous le minimum de 4,5:1.
    warning: { bg: 'bg-[var(--toaster-bg-warning)]', text: 'text-[var(--toaster-text-on-warning)]', Icon: AlertTriangle },
    danger: { bg: 'bg-[var(--toaster-bg-danger)]', Icon: AlertCircle },
  };

  const { bg, text = 'text-[var(--toaster-text-inverse)]', Icon } = statusConfig[status];

  return (
    <div
      {...props}
      ref={ref}
      role={status === 'danger' ? 'alert' : 'status'}
      aria-live={status === 'danger' ? 'assertive' : 'polite'}
      className={`fixed bottom-[var(--toaster-offset-bottom)] left-1/2 -translate-x-1/2 z-50 w-full max-w-[var(--toaster-width)] min-h-[var(--toaster-min-height)] px-[var(--toaster-padding-x)] py-[var(--toaster-padding-y)] rounded-[var(--toaster-radius)] shadow-[var(--toaster-shadow)] flex items-center justify-between gap-[var(--toaster-gap)] ${text} ${bg} ${className}`}
    >
      <div className="flex items-center gap-[var(--toaster-icon-gap)] min-w-0">
        <Icon className="size-[var(--toaster-icon-size)] shrink-0" />
        <span
          style={{ fontFamily: 'var(--font-body, "Source Sans Pro", sans-serif)' }}
          className="text-[length:var(--toaster-font-size)] font-[number:var(--font-weight-regular)] leading-[var(--line-height-22)]"
        >
          {message}
        </span>
      </div>

      <button
        type="button"
        onClick={onClose}
        aria-label="Fermer la notification"
        className="libapp-focus-icon libapp-focus-inverse size-[var(--toaster-close-size)] p-0 bg-transparent border-0 flex items-center justify-center text-current cursor-pointer shrink-0 rounded-[var(--radius-4)] hover:opacity-[var(--opacity-hover)] "
      >
        <AppIcon name="close" size={16} aria-hidden="true" className="size-[var(--toaster-close-icon-size)]" />
      </button>
    </div>
  );
});
