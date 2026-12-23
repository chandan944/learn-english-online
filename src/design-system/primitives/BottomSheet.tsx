import React, { useEffect } from 'react';
import { IconClose } from '../icons/Icons';

interface BottomSheetProps {
  open: boolean;
  onClose: () => void;
  titleId?: string;
  headerLeft?: React.ReactNode;
  footer?: React.ReactNode;
  fullHeight?: boolean;
  accentVars?: React.CSSProperties;
  children: React.ReactNode;
}

/** Native-feeling mobile bottom sheet (used for Unit Inspector, Search, and future modals). */
export const BottomSheet: React.FC<BottomSheetProps> = ({
  open,
  onClose,
  titleId,
  headerLeft,
  footer,
  fullHeight = false,
  accentVars,
  children,
}) => {
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  if (!open) return null;

  return (
    <div className="sheet-root">
      <div className="sheet-backdrop" onClick={onClose} aria-hidden="true" />
      <section
        className={`sheet ${fullHeight ? 'sheet--tall' : ''}`}
        style={accentVars}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
      >
        <div className="sheet__grab" aria-hidden="true">
          <span className="sheet__handle" />
        </div>

        <header className="sheet__header">
          <div className="sheet__header-left">{headerLeft}</div>
          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Close"
          >
            <IconClose size={18} />
          </button>
        </header>

        <div className="sheet__body">{children}</div>

        {footer && <footer className="sheet__footer">{footer}</footer>}
      </section>
    </div>
  );
};
