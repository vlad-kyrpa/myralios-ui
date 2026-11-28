import {
  createContext,
  useContext,
  useId,
  useLayoutEffect,
  useRef,
  type ComponentPropsWithRef,
  type MouseEvent,
  type PointerEvent,
  type SyntheticEvent,
} from 'react';
import {
  combine,
  compound,
  IconName,
  IconSvg,
  mergeRefs,
  Size,
  type DescriptionProps,
  type SizeProps,
} from '../core';
import styles from './Modal.module.css';

type ModalContextValue = {
  titleId: string;
  descriptionId: string;
  closeLabel: string;
  onClose: () => void;
};

const ModalContext = createContext<ModalContextValue | null>(null);

function useModal(part: string): ModalContextValue {
  const context = useContext(ModalContext);
  if (!context) throw new Error(`<Modal.${part}> must be used inside <Modal>.`);
  return context;
}

export type ModalProps = Omit<ComponentPropsWithRef<'dialog'>, 'open' | 'onClose'> &
  SizeProps & {
    /** Whether the modal is shown. */
    open: boolean;
    /**
     * Called when the user asks to close it: Esc, the close button, a backdrop click
     * or a `<form method="dialog">` submit. Set `open` to `false` in response.
     */
    onClose: () => void;
    /** Close when the backdrop is clicked. Default `true`. */
    closeOnBackdrop?: boolean;
    /** Accessible name of the close button in `Modal.Header`. Default `"Close"`. */
    closeLabel?: string;
  };

/**
 * Dialog that blocks the rest of the page, built on the native `<dialog>`:
 * the browser traps focus, closes on Esc, makes the page inert and returns focus on close.
 * Compose it from `Modal.Header`, `Modal.Body` and `Modal.Footer`.
 * Focus starts on the first focusable element; mark another with `data-autofocus` (not `autoFocus`).
 * Content stays mounted while closed, so form fields keep their values between openings.
 * Without a `Modal.Header`, give it an `aria-label`.
 */
function ModalRoot({
  open,
  onClose,
  size = Size.Md,
  closeOnBackdrop = true,
  closeLabel = 'Close',
  className,
  children,
  ref,
  onCancel,
  onClick,
  onPointerDown,
  'aria-label': ariaLabel,
  ...rest
}: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pressedBackdrop = useRef(false);
  const baseId = useId();
  const titleId = `${baseId}-title`;
  const descriptionId = `${baseId}-description`;

  // Keep the native dialog in sync with `open`. Layout effect: no frame of the wrong state.
  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      // React's autoFocus only fires on mount (the content is mounted while closed), so use data-autofocus.
      dialog.querySelector<HTMLElement>('[data-autofocus]')?.focus();
    }
    if (!open && dialog.open) dialog.close();
  }, [open]);

  // Esc: keep the dialog open and let the owner decide via `onClose`.
  const handleCancel = (event: SyntheticEvent<HTMLDialogElement>) => {
    onCancel?.(event);
    event.preventDefault();
    onClose();
  };

  // The browser can still close it on its own (form method="dialog", repeated Esc).
  const handleNativeClose = () => {
    if (open) onClose();
  };

  // A click is on the backdrop only when it targets the dialog itself (content sits in .panel)
  // and also started there, so a text selection dragged out of the content doesn't close it.
  const handlePointerDown = (event: PointerEvent<HTMLDialogElement>) => {
    onPointerDown?.(event);
    pressedBackdrop.current = event.target === event.currentTarget;
  };

  const handleClick = (event: MouseEvent<HTMLDialogElement>) => {
    onClick?.(event);
    if (closeOnBackdrop && pressedBackdrop.current && event.target === event.currentTarget) {
      onClose();
    }
    pressedBackdrop.current = false;
  };

  return (
    <ModalContext value={{ titleId, descriptionId, closeLabel, onClose }}>
      <dialog
        ref={mergeRefs(dialogRef, ref)}
        aria-label={ariaLabel}
        aria-labelledby={ariaLabel ? undefined : titleId}
        aria-describedby={descriptionId}
        className={combine(styles.modal, styles[size], className)}
        onCancel={handleCancel}
        onClose={handleNativeClose}
        onPointerDown={handlePointerDown}
        onClick={handleClick}
        {...rest}
      >
        <div className={styles.panel}>{children}</div>
      </dialog>
    </ModalContext>
  );
}

/** `children` is the title. */
export type ModalHeaderProps = ComponentPropsWithRef<'div'> &
  DescriptionProps & {
    /** Hide the close button, e.g. when the footer already has a Cancel button. */
    hideClose?: boolean;
  };

/** Title (and optional description) of a Modal, with a close button. Names the dialog. */
function ModalHeader({
  description,
  hideClose = false,
  className,
  children,
  ...rest
}: ModalHeaderProps) {
  const { titleId, descriptionId, closeLabel, onClose } = useModal('Header');

  return (
    <div className={combine(styles.header, className)} {...rest}>
      <div className={styles.heading}>
        <h2 id={titleId} className={styles.title}>
          {children}
        </h2>
        {description && (
          <p id={descriptionId} className={styles.description}>
            {description}
          </p>
        )}
      </div>
      {!hideClose && (
        <button type="button" className={styles.close} aria-label={closeLabel} onClick={onClose}>
          <IconSvg name={IconName.Close} />
        </button>
      )}
    </div>
  );
}

export type ModalBodyProps = ComponentPropsWithRef<'div'>;

/** Main content of a Modal. Scrolls when the content is taller than the screen. */
function ModalBody({ className, ...rest }: ModalBodyProps) {
  return <div className={combine(styles.body, className)} {...rest} />;
}

export type ModalFooterProps = ComponentPropsWithRef<'div'>;

/** Actions of a Modal, aligned to the end. Put the primary action last. */
function ModalFooter({ className, ...rest }: ModalFooterProps) {
  return <div className={combine(styles.footer, className)} {...rest} />;
}

export const Modal = compound(ModalRoot, {
  Header: ModalHeader,
  Body: ModalBody,
  Footer: ModalFooter,
});
