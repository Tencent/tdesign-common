const period = 200;
const rippleExtraWidth = 20;
const rippleSkew = 'skewX(-8deg)';
// Transition duration of the element's own background and other properties
// (aligned with the less variable @anim-duration-base). Used so that when the
// element switches to disabled, the ripple background transition finishes in
// sync with the element itself, avoiding a visual split.
const elementTransitionPeriod = 200;
const noneRippleBg = 'rgba(0, 0, 0, 0)';
const defaultRippleColor = 'rgba(0, 0, 0, 0.35)';

export interface RippleOptions {
  /**
   * Fixed ripple color, highest priority; when omitted, falls back to the CSS
   * variable `--td-ripple-color`, then to the default `rgba(0, 0, 0, 0.35)`.
   */
  fixedRippleColor?: string;
}

/**
 * Get the ripple animation color: fixedRippleColor → CSS variable
 * `--td-ripple-color` → default color.
 * Note: color overrides uniformly go through the `--td-ripple-color` CSS
 * variable (no per-element attribute contract).
 */
export function getRippleColor(el: HTMLElement, fixedRippleColor?: string): string {
  if (fixedRippleColor) {
    return fixedRippleColor;
  }
  // use css variable, check if element is valid before calling getComputedStyle
  if (el instanceof Element) {
    const cssVariable = getComputedStyle(el).getPropertyValue('--td-ripple-color');
    if (cssVariable) {
      return cssVariable;
    }
  }
  return defaultRippleColor;
}

/**
 * Skewed-sweep (skewX) click-feedback animation, framework-agnostic core.
 *
 * Attaches a `pointerdown` listener to the element; on left-button press it
 * injects a fully inline-styled ripple node that sweeps from left to right
 * along a fixed origin (`right: 100%`). The animation does not depend on the
 * click coordinates (unlike Material-style radial ripples).
 *
 * Paint order: the ripple container has a negative z-index, painted above the
 * host background but below all in-flow content (text, icons) — so the ripple
 * never covers content as it sweeps (the host is given `isolation: isolate`
 * to create a stacking context).
 *
 * Respects `prefers-reduced-motion: reduce`: no-op when the system reduces
 * motion.
 *
 * @param el DOM element to attach the skewed-sweep animation to
 * @param opts optional configuration
 * @returns cleanup function (removes listeners and leftover nodes)
 */
export function createRipple(el: HTMLElement, opts?: RippleOptions): () => void {
  if (typeof document === 'undefined') {
    return () => {};
  }

  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)');

  let rippleContainer: HTMLDivElement | null = null;
  // Record pre-override inline values (null = never overridden); restored on
  // cleanup to avoid style pollution
  let originalPosition: string | null = null;
  let originalIsolation: string | null = null;
  // Per-ripple disposers for ripples still animating; invoked by the outer
  // cleanup so listeners, observers and timers never outlive createRipple
  const activeRipples = new Set<() => void>();

  const handleAddRipple = (e: MouseEvent): void => {
    if (e.button !== 0) return;

    // Respect the system "reduce motion" setting
    if (reducedMotion?.matches) return;

    // Native state check: skip disabled elements (Button's loading is mapped
    // to the disabled attribute). Also skip `[aria-disabled="true"]` — anchors
    // and other non-form elements have no native disabled attribute and use
    // ARIA instead (e.g. MenuLink). And skip `[data-disabled]` — the
    // Radix / Reka / RAC convention carried by primitive items and propagated
    // by components that mirror their own disabled state onto a ripple host
    // (e.g. a Tree row's label, which is a plain span with no native or ARIA
    // disabled marker of its own). Only the host itself is inspected, so a
    // still-interactive descendant of a disabled region (e.g. per-node
    // operations buttons inside a disabled Tree row) keeps its feedback.
    if (el.matches(':disabled, [aria-disabled="true"], [data-disabled]')) return;

    const rippleColor = getRippleColor(el, opts?.fixedRippleColor);

    const elStyle = getComputedStyle(el);

    const elBorder = parseInt(elStyle.borderWidth, 10);
    const border = elBorder > 0 ? elBorder : 0;

    if (!rippleContainer) {
      rippleContainer = document.createElement('div');
    }

    if (rippleContainer.parentNode === null) {
      Object.assign(rippleContainer.style, {
        position: 'absolute',
        // Negative z-index: painted above the host background but below all
        // in-flow content (text/icons), so the ripple never covers content as
        // it sweeps. Slot text is bare text nodes that cannot be raised
        // individually, hence the dedicated container approach.
        zIndex: '-1',
        left: `${0 - border}px`,
        top: `${0 - border}px`,
        // Percentage sizing so the container keeps covering the element when
        // its size changes after the click (e.g. a loading icon appears);
        // otherwise the element's own transitioning background would show
        // through on the right, creating a "left-right split"
        width: `calc(100% + ${border * 2}px)`,
        height: `calc(100% + ${border * 2}px)`,
        borderRadius: elStyle.borderRadius,
        pointerEvents: 'none',
        overflow: 'hidden',
      });
      rippleContainer.dataset.slot = 'ripple';
      el.appendChild(rippleContainer);
    }
    const ripple = document.createElement('div');

    Object.assign(ripple.style, {
      marginTop: '0',
      marginLeft: '0',
      right: '100%',
      // Percentage sizing and translation so the ripple still covers the full
      // button when a loading icon widens it
      width: `calc(100% + ${rippleExtraWidth}px)`,
      height: '100%',
      transition: `transform ${period}ms cubic-bezier(.38, 0, .24, 1), background ${period * 2}ms linear`,
      transform: rippleSkew,
      pointerEvents: 'none',
      position: 'absolute',
      backgroundColor: rippleColor,
      opacity: '0.9',
    });
    ripple.dataset.slot = 'ripple-inner';

    // fix position: the ripple container is positioned relative to the host
    let initPosition = el.style.position;
    if (!initPosition) {
      initPosition = elStyle.position;
    }
    if (initPosition === '' || initPosition === 'static') {
      if (originalPosition === null) {
        originalPosition = el.style.position;
      }
      el.style.position = 'relative';
    }
    // Create a stacking context: otherwise the negative z-index ripple would
    // escape through to ancestor layers and be hidden behind the host's own
    // background
    if (!el.style.isolation) {
      if (originalIsolation === null) {
        originalIsolation = el.style.isolation;
      }
      el.style.isolation = 'isolate';
    }
    rippleContainer.insertBefore(ripple, rippleContainer.firstChild);

    const sweepTimer = setTimeout(() => {
      ripple.style.transform = `translateX(calc(100% - ${rippleExtraWidth}px)) ${rippleSkew}`;
    }, 0);

    // Guard against clearing the same ripple multiple times
    let cleared = false;
    // Observer watching the element's disabled attribute; disconnected in
    // handleClearRipple
    let disabledObserver: MutationObserver | null = null;

    // Clear the ripple animation node / ripple container
    let removeTimer: ReturnType<typeof setTimeout> | undefined;
    const handleClearRipple = (): void => {
      if (cleared) return;
      cleared = true;
      ripple.style.backgroundColor = noneRippleBg;

      if (disabledObserver) {
        disabledObserver.disconnect();
        disabledObserver = null;
      }

      clearTimeout(sweepTimer);
      el.removeEventListener('pointerup', handleClearRipple, false);
      el.removeEventListener('pointerleave', handleClearRipple, false);

      removeTimer = setTimeout(
        () => {
          activeRipples.delete(disposeRipple);
          ripple.remove();
          if (rippleContainer?.children.length === 0) {
            rippleContainer.remove();
            rippleContainer = null;
          }
        },
        period * 2 + 100
      );
    };

    // Full teardown for one ripple: invoked by handleClearRipple's timer (normal
    // path) or by the outer cleanup (ripple still animating when createRipple's
    // cleanup runs)
    const disposeRipple = (): void => {
      if (disabledObserver) {
        disabledObserver.disconnect();
        disabledObserver = null;
      }
      clearTimeout(sweepTimer);
      clearTimeout(removeTimer);
      el.removeEventListener('pointerup', handleClearRipple, false);
      el.removeEventListener('pointerleave', handleClearRipple, false);
      ripple.remove();
    };
    activeRipples.add(disposeRipple);

    // Watch the element's disabled attribute: when the element is switched to
    // disabled while the ripple is animating (e.g. the click callback sets the
    // button to loading), the element's own background transition
    // (@anim-duration-base) is much shorter than the ripple's background
    // transition (period * 2), causing a visual split where the element has
    // already reached its new background while the ripple is still slowly
    // fading out. As soon as the state switch is detected, shorten the
    // ripple's background transition to match the element's own and trigger
    // cleanup so both finish fading together.
    if (typeof MutationObserver !== 'undefined') {
      disabledObserver = new MutationObserver(() => {
        if (el.matches(':disabled')) {
          // Sync the background transition duration with the element's own,
          // keeping the original transform timing
          ripple.style.transition = `transform ${period}ms cubic-bezier(.38, 0, .24, 1), background ${elementTransitionPeriod}ms linear`;
          handleClearRipple();
        }
      });
      disabledObserver.observe(el, { attributes: true, attributeFilter: ['disabled'] });
    }

    el.addEventListener('pointerup', handleClearRipple, false);
    el.addEventListener('pointerleave', handleClearRipple, false);
  };

  el.addEventListener('pointerdown', handleAddRipple, false);

  return () => {
    el.removeEventListener('pointerdown', handleAddRipple, false);
    // Tear down any ripples still animating: listeners, observers and timers
    // must not outlive the createRipple instance even if the host element
    // stays mounted (e.g. ripple disabled at runtime)
    for (const disposeRipple of activeRipples) {
      disposeRipple();
    }
    activeRipples.clear();
    if (rippleContainer) {
      rippleContainer.remove();
      rippleContainer = null;
    }
    // Restore pre-override inline styles (null = never overridden) to avoid
    // style pollution
    if (originalPosition !== null) {
      el.style.position = originalPosition;
    }
    if (originalIsolation !== null) {
      el.style.isolation = originalIsolation;
    }
  };
}
