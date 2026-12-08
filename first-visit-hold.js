(() => {
  'use strict';

  // ==================================================
  // CONFIGURATION
  // ==================================================

  const CONFIG = {
    mobileBreakpoint: 767,
    alignmentTolerance: 3,

    sections: [
      {
        selector: '.section_cta',
        holdDuration: 1000
      },
      {
        selector: '.section_partners',
        holdDuration: 1000
      }
    ]
  };

  function initFirstVisitHold() {

    // Mobile touch devices only.
    const isMobile = window.matchMedia(
      `(max-width: ${CONFIG.mobileBreakpoint}px)`
    ).matches;

    const isTouchDevice = window.matchMedia(
      '(hover: none) and (pointer: coarse)'
    ).matches;

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (!isMobile || !isTouchDevice || reducedMotion) {
      return;
    }

    const sections = CONFIG.sections
      .map(item => ({
        ...item,
        element: document.querySelector(item.selector),
        visited: false
      }))
      .filter(item => item.element);

    if (!sections.length) return;

    // ==================================================
    // STATE
    // ==================================================

    let isHolding = false;
    let holdTimer = null;
    let previousY = window.scrollY;

    let savedStyles = [];

    // ==================================================
    // TEMPORARY SCROLL LOCK
    // ==================================================

    function setTemporaryStyle(element, property, value) {
      savedStyles.push({
        element,
        property,
        value: element.style.getPropertyValue(property),
        priority: element.style.getPropertyPriority(property)
      });

      element.style.setProperty(
        property,
        value,
        'important'
      );
    }

    function preventScroll(event) {
      if (!isHolding) return;

      // Allow pinch-to-zoom.
      if (event.touches && event.touches.length > 1) {
        return;
      }

      if (event.cancelable) {
        event.preventDefault();
      }
    }

    function lockScroll() {
      const html = document.documentElement;
      const body = document.body;

      savedStyles = [];

      setTemporaryStyle(html, 'overflow-y', 'hidden');
      setTemporaryStyle(body, 'overflow-y', 'hidden');

      setTemporaryStyle(html, 'overscroll-behavior-y', 'none');
      setTemporaryStyle(body, 'overscroll-behavior-y', 'none');

      setTemporaryStyle(html, 'scroll-behavior', 'auto');

      window.addEventListener(
        'touchmove',
        preventScroll,
        { passive: false }
      );

      window.addEventListener(
        'wheel',
        preventScroll,
        { passive: false }
      );
    }

    function unlockScroll() {
      window.removeEventListener(
        'touchmove',
        preventScroll
      );

      window.removeEventListener(
        'wheel',
        preventScroll
      );

      savedStyles.reverse().forEach(item => {
        if (item.value) {
          item.element.style.setProperty(
            item.property,
            item.value,
            item.priority
          );
        } else {
          item.element.style.removeProperty(
            item.property
          );
        }
      });

      savedStyles = [];
    }

    // ==================================================
    // HOLD CONTROLLER
    // ==================================================

    function releaseHold() {
      if (!isHolding) return;

      if (holdTimer !== null) {
        clearTimeout(holdTimer);
        holdTimer = null;
      }

      unlockScroll();

      previousY = window.scrollY;
      isHolding = false;

      console.log('[First Visit Hold] Released.');

      // No further monitoring once both holds are complete.
      if (sections.every(section => section.visited)) {
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', releaseHold);
        window.removeEventListener('pagehide', releaseHold);

        console.log(
          '[First Visit Hold] All holds completed.'
        );
      }
    }

    function startHold(section) {
      if (isHolding || section.visited) return;

      section.visited = true;
      isHolding = true;

      // Lock native scrolling before correcting alignment.
      lockScroll();

      // Calculate the exact section position after locking.
      const rect = section.element.getBoundingClientRect();

      const targetY = Math.max(
        0,
        Math.min(
          window.scrollY + rect.top,
          document.documentElement.scrollHeight -
            window.innerHeight
        )
      );

      // Perform a single alignment correction.
      // Do not repeatedly enforce the scroll position.
      window.scrollTo({
        top: targetY,
        left: 0,
        behavior: 'instant'
      });

      previousY = window.scrollY;

      console.log(
        '[First Visit Hold] Holding:',
        section.selector,
        section.holdDuration + 'ms'
      );

      holdTimer = setTimeout(
        releaseHold,
        section.holdDuration
      );
    }

    // ==================================================
    // FIRST-VISIT CROSSING DETECTION
    // ==================================================

    function onScroll() {
      const currentY = window.scrollY;
      const lastY = previousY;

      previousY = currentY;

      if (isHolding) return;

      // Only trigger during downward scrolling.
      if (currentY <= lastY) return;

      let target = null;

      for (const section of sections) {
        if (section.visited) continue;

        const rect = section.element.getBoundingClientRect();
        const sectionY = currentY + rect.top;

        // Detect crossing the section's top boundary,
        // even if a fast swipe skips exact alignment.
        const crossedBoundary =
          lastY <= sectionY &&
          currentY >= sectionY;

        // Also allow activation when already very close
        // to alignment during downward movement.
        const reachedAlignment =
          Math.abs(rect.top) <= CONFIG.alignmentTolerance;

        if (!crossedBoundary && !reachedAlignment) {
          continue;
        }

        // If multiple sections are crossed in one event,
        // prioritize the first section encountered.
        if (!target || sectionY < target.y) {
          target = {
            section,
            y: sectionY
          };
        }
      }

      if (!target) return;

      console.log(
        '[First Visit Hold] Section reached:',
        target.section.selector,
        '| Scroll delta:',
        Math.round(currentY - lastY) + 'px'
      );

      startHold(target.section);
    }

    // ==================================================
    // EVENT LISTENERS
    // ==================================================

    window.addEventListener(
      'scroll',
      onScroll,
      { passive: true }
    );

    window.addEventListener(
      'resize',
      releaseHold
    );

    window.addEventListener(
      'pagehide',
      releaseHold
    );

    console.log(
      '[First Visit Hold] Mobile CTA + Partners ready. V2'
    );
  }

  // ==================================================
  // INITIALIZATION
  // ==================================================

  if (document.readyState === 'complete') {
    initFirstVisitHold();
  } else {
    window.addEventListener(
      'load',
      initFirstVisitHold,
      { once: true }
    );
  }
})();
