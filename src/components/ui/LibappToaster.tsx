import React, { useEffect } from 'react';
import { X, AlertTriangle, AlertCircle } from 'lucide-react';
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
    { bg: string; Icon: React.ComponentType<{ className?: string }> }
  > = {
    neutral: { bg: 'bg-[var(--toaster-bg-default)]', Icon: Info },
    info: { bg: 'bg-[var(--color-bg-status-info)]', Icon: Info },
    success: { bg: 'bg-[var(--color-bg-status-success)]', Icon: CheckCircle2 },
    warning: { bg: 'bg-[var(--color-bg-status-warning)]', Icon: AlertTriangle },
    danger: { bg: 'bg-[var(--color-bg-status-danger)]', Icon: AlertCircle },
  };

  const { bg, Icon } = statusConfig[status];

  return (
    <div
      {...props}
      ref={ref}
      role={status === 'danger' ? 'alert' : 'status'}
      aria-live={status === 'danger' ? 'assertive' : 'polite'}
      className={`fixed bottom-[var(--toaster-offset-bottom)] left-1/2 -translate-x-1/2 z-50 w-full max-w-[var(--toaster-width)] min-h-[var(--toaster-min-height)] px-[var(--toaster-padding-x)] py-[var(--toaster-padding-y)] rounded-[var(--toaster-radius)] shadow-[var(--shadow-elevated)] flex items-center justify-between gap-[var(--toaster-gap)] text-[var(--toaster-text-inverse)] ${bg} ${className}`}
    >
      <div className="flex items-center gap-[var(--toaster-icon-gap)] min-w-0">
        <Icon className="size-[var(--toaster-icon-size)] shrink-0" />
        <span
          style={{ fontFamily: 'var(--font-body, "Source Sans Pro", sans-serif)' }}
          className="text-[length:var(--toaster-font-size)] font-[number:var(--font-weight-regular)] leading-[var(--line-height-20)]"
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
        <X className="size-[var(--toaster-close-icon-size)]" strokeWidth={2.2} />
      </button>
    </div>
  );
});
