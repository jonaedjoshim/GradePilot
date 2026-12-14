const FOCUSABLE_SELECTOR = [
  "a[href]",
  "button:not([disabled])",
  "input:not([disabled])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  '[tabindex]:not([tabindex="-1"])',
].join(", ");

/**
 * Visible, enabled focusable elements inside a dialog container, in DOM
 * order. The selector already excludes disabled controls; the rect check
 * drops hidden ones (collapsed sections, `hidden` helpers, …).
 */
export function getFocusableElements(container) {
  if (!container || typeof container.querySelectorAll !== "function") {
    return [];
  }

  return [...container.querySelectorAll(FOCUSABLE_SELECTOR)].filter(
    (element) =>
      !element.disabled &&
      typeof element.getClientRects === "function" &&
      element.getClientRects().length > 0,
  );
}

/**
 * Pure trap decision: given the focusable elements and the currently
 * focused one, return the element focus should wrap to — or null to let the
 * browser move focus naturally. Focus that escaped the dialog wraps to the
 * first (Tab) or last (Shift+Tab) element.
 */
export function getTrapTarget(elements, activeElement, shiftKey) {
  if (!elements?.length) return null;

  const index = elements.indexOf(activeElement);

  if (index === -1) {
    return shiftKey ? elements[elements.length - 1] : elements[0];
  }

  if (shiftKey && index === 0) {
    return elements[elements.length - 1];
  }

  if (!shiftKey && index === elements.length - 1) {
    return elements[0];
  }

  return null;
}

/**
 * Keyboard handler helper for modal dialogs: call from the dialog's
 * keydown listener. Keeps Tab focus cycling inside the container.
 * Returns true when focus was moved (and the default was prevented).
 */
export function trapTab(event, container) {
  if (event?.key !== "Tab") return false;

  const target = getTrapTarget(
    getFocusableElements(container),
    document.activeElement,
    event.shiftKey,
  );

  if (!target) return false;

  event.preventDefault();
  target.focus();
  return true;
}
