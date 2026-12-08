import React from 'react';
import { AlertTriangle, AlertCircle } from 'lucide-react';
import { AppIcon } from '@/components/icons/AppIcon';

const Info = ({ className }: { className?: string }) => <AppIcon name="info" className={className} />;
const CheckCircle2 = ({ className }: { className?: string }) => <AppIcon name="check-circle" className={className} />;

export type MessageInfoStatus = 'info' | 'success' | 'warning' | 'danger' | 'neutral';

export interface LibappMessageInfoProps {
  status?: MessageInfoStatus;
  title?: string;
  message: string;
  showIcon?: boolean;
  className?: string;
}

export const LibappMessageInfo: React.FC<LibappMessageInfoProps> = ({
  status = 'info',
  title,
  message,
  showIcon = true,
  className = '',
}) => {
  const styles: Record<
    MessageInfoStatus,
    { bg: string; iconColor: string; Icon: React.ComponentType<{ className?: string }> }
  > = {
    info: {
      bg: 'bg-[var(--messageinfo-info-bg)]',
      iconColor: 'text-[var(--messageinfo-info-icon)]',
      Icon: Info,
    },
    success: {
      bg: 'bg-[var(--color-bg-status-success-light)]',
      iconColor: 'text-[var(--color-icon-status-success)]',
      Icon: CheckCircle2,
    },
    warning: {
      bg: 'bg-[var(--color-bg-status-warning-light)]',
      iconColor: 'text-[var(--color-icon-status-warning)]',
      Icon: AlertTriangle,
    },
    danger: {
      bg: 'bg-[var(--color-bg-status-danger-light)]',
      iconColor: 'text-[var(--color-icon-status-danger)]',
      Icon: AlertCircle,
    },
    neutral: {
      bg: 'bg-[var(--color-bg-status-neutral)]',
      iconColor: 'text-[var(--color-icon-status-neutral)]',
      Icon: Info,
    },
  };

  const { bg, iconColor, Icon } = styles[status];

  return (
    <div
      role="note"
      className={`w-full rounded-[8px] p-3.5 flex items-start gap-3 ${bg} ${className}`}
    >
      {showIcon && (
        <Icon className={`w-5 h-5 shrink-0 mt-0.5 ${iconColor}`} />
      )}

      <div className="flex flex-col gap-1 min-w-0">
        {title && (
          <h4
            style={{ fontFamily: 'var(--font-heading, Montserrat, sans-serif)' }}
            className="text-[14px] font-semibold text-[var(--color-text-primary)] m-0"
          >
            {title}
          </h4>
        )}
        <p
          style={{ fontFamily: 'var(--font-body, "Source Sans Pro", sans-serif)' }}
          className="text-[14px] leading-snug text-[var(--color-text-primary)] m-0"
        >
          {message}
        </p>
      </div>
    </div>
  );
};
