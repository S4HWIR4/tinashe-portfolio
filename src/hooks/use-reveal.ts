import { useEffect, useRef } from "react";

/**
 * Adds `.is-visible` to descendant `.reveal` elements as they intersect.
 * Uses a MutationObserver so elements added after async data loads are also
 * picked up — otherwise data-driven sections (Work, Process, Testimonial)
 * stay invisible because they render after the initial mount.
 */
export const useReveal = <T extends HTMLElement = HTMLDivElement>() => {
  const ref = useRef<T>(null);

  useEffect(() => {
    const root = ref.current ?? document.body;
    let staggerIndex = 0;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    const observe = (el: HTMLElement) => {
      // Skip elements already made visible or already being observed
      if (el.classList.contains("is-visible") || el.dataset.observed) return;
      el.dataset.observed = "1";
      if (!el.style.transitionDelay) {
        el.style.transitionDelay = `${Math.min(staggerIndex * 70, 400)}ms`;
        staggerIndex++;
      }
      io.observe(el);
    };

    // Observe elements already in the DOM at mount time
    root.querySelectorAll<HTMLElement>(".reveal").forEach(observe);

    // Watch for .reveal elements added later (after async data resolves)
    const mo = new MutationObserver((mutations) => {
      mutations.forEach((m) => {
        m.addedNodes.forEach((node) => {
          if (!(node instanceof HTMLElement)) return;
          if (node.classList.contains("reveal")) observe(node);
          node.querySelectorAll<HTMLElement>(".reveal").forEach(observe);
        });
      });
    });

    mo.observe(root, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  return ref;
};
