import React from 'react';
import * as Popover from '@radix-ui/react-popover';
import { AppIcon } from '../icons/AppIcon';

export interface LibappFieldInfoProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  children?: React.ReactNode;
}

/** Optional contextual help beside a field label; activate by touch or keyboard. */
export const LibappFieldInfo = React.forwardRef<HTMLButtonElement, LibappFieldInfoProps>(
  ({ label, children, className = '', onClick, ...props }, ref) => (
    <Popover.Root>
      <Popover.Trigger asChild>
        <button
          {...props}
          ref={ref}
          type="button"
          aria-label={`Information sur ${label}`}
          onClick={onClick}
          className={`libapp-focus-icon libapp-field-info-trigger ${className}`}
        >
          <AppIcon name="info" size={16} />
        </button>
      </Popover.Trigger>
      {children && (
        <Popover.Portal>
          <Popover.Content
            role="tooltip"
            side="bottom"
            align="start"
            sideOffset={8}
            collisionPadding={16}
            className="libapp-field-info-content"
            onOpenAutoFocus={(event) => event.preventDefault()}
          >
            {children}
            <Popover.Arrow className="fill-[var(--field-info-bg)]" />
          </Popover.Content>
        </Popover.Portal>
      )}
    </Popover.Root>
  ),
);
LibappFieldInfo.displayName = 'LibappFieldInfo';