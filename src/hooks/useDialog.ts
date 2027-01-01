import { useEffect, useRef } from 'react';

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled]):not([tabindex="-1"])',
  'input:not([disabled]):not([tabindex="-1"])',
  'select:not([disabled]):not([tabindex="-1"])',
  'textarea:not([disabled]):not([tabindex="-1"])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');

/**
 * Module-level LIFO stack of open dialogs. Only the topmost dialog reacts to
 * Escape / Tab, so stacked layers (e.g. Filters + City drawer + Sources modal)
 * close one at a time instead of all at once.
 */
const dialogStack: symbol[] = [];

function isTopmost(id: symbol): boolean {
  return dialogStack[dialogStack.length - 1] === id;
}

function isFocusable(el: HTMLElement | null): el is HTMLElement {
  return Boolean(el && el.isConnected && el.offsetParent !== null && el !== document.body);
}

interface UseDialogOptions {
  open: boolean;
  onClose: () => void;
  /** Trap Tab / Shift+Tab inside the dialog (modal sheets & overlays). */
  trapFocus?: boolean;
  restoreFocus?: boolean;
  /** CSS selector (inside the dialog) to receive initial focus, e.g. the heading. */
  initialFocusSelector?: string;
  /** Close when the user presses outside the dialog (non-modal popovers). */
  closeOnOutsidePointer?: boolean;
  /** CSS selector for external toggle triggers whose clicks should not close the popover before their own onClick runs. */
  ignoreOutsideSelector?: string;
}

/**
 * Shared accessible dialog/drawer hook:
 * - Dismisses on Escape (topmost layer only)
 * - Moves focus into the dialog on open & restores it on close, with a safe
 *   fallback when the original trigger (e.g. a globe pin) no longer exists
 * - Optionally traps Tab inside modal dialogs
 */
export function useDialog<T extends HTMLElement = HTMLElement>({
  open,
  onClose,
  trapFocus = true,
  restoreFocus = true,
  initialFocusSelector,
  closeOnOutsidePointer = false,
  ignoreOutsideSelector,
}: UseDialogOptions) {
  const containerRef = useRef<T | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!open) return;

    const id = Symbol('dialog');
    dialogStack.push(id);

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    const getFocusables = () => {
      const container = containerRef.current;
      if (!container) return [] as HTMLElement[];
      return Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
        (el) => el.offsetParent !== null
      );
    };

    // Move focus inside container on next frame (after Framer Motion mount)
    const raf = requestAnimationFrame(() => {
      const container = containerRef.current;
      if (!container) return;
      const preferred = initialFocusSelector
        ? container.querySelector<HTMLElement>(initialFocusSelector)
        : null;
      if (preferred) {
        preferred.focus({ preventScroll: true });
        return;
      }
      const focusables = getFocusables();
      if (focusables.length > 0) {
        focusables[0].focus({ preventScroll: true });
      } else {
        container.focus({ preventScroll: true });
      }
    });

    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isTopmost(id) || e.defaultPrevented) return;

      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopImmediatePropagation();
        onCloseRef.current();
        return;
      }

      if (trapFocus && e.key === 'Tab') {
        const container = containerRef.current;
        if (!container) return;
        const focusables = getFocusables();
        if (focusables.length === 0) {
          e.preventDefault();
          return;
        }
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement as HTMLElement | null;

        if (e.shiftKey) {
          if (!active || active === first || !container.contains(active)) {
            e.preventDefault();
            last.focus();
          }
        } else if (!active || active === last || !container.contains(active)) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (!closeOnOutsidePointer || !isTopmost(id)) return;
      const container = containerRef.current;
      const target = e.target as Node | null;
      if (container && target && !container.contains(target)) {
        // Ignore clicks on explicit trigger selectors or the element that toggled the popover
        if (
          ignoreOutsideSelector &&
          target instanceof Element &&
          target.closest(ignoreOutsideSelector)
        ) {
          return;
        }
        if (previousFocusRef.current && previousFocusRef.current.contains(target)) return;
        onCloseRef.current();
      }
    };

    // Listen in bubble phase so inner comboboxes/popovers handle Escape first
    window.addEventListener('keydown', handleKeyDown, false);
    document.addEventListener('pointerdown', handlePointerDown, true);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('keydown', handleKeyDown, false);
      document.removeEventListener('pointerdown', handlePointerDown, true);
      const idx = dialogStack.indexOf(id);
      if (idx >= 0) dialogStack.splice(idx, 1);

      if (!restoreFocus) return;
      const active = document.activeElement as HTMLElement | null;
      const container = containerRef.current;
      // Only restore when focus is lost (body) or still inside the closing dialog
      const focusIsLost =
        !active || active === document.body || (container ? container.contains(active) : true);
      if (!focusIsLost) return;

      const previous = previousFocusRef.current;
      // Defer so the exiting dialog no longer steals focus
      requestAnimationFrame(() => {
        if (isFocusable(previous)) {
          previous.focus({ preventScroll: true });
          return;
        }
        const fallback = document.querySelector<HTMLElement>('[data-focus-fallback]');
        fallback?.focus({ preventScroll: true });
      });
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, trapFocus, restoreFocus, initialFocusSelector, closeOnOutsidePointer, ignoreOutsideSelector]);

  return containerRef;
}
