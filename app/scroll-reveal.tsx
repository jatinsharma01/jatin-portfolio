"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

// Elements that fade and rise into view as they scroll in.
const PAGE_TARGETS = [
  "h1", "h2", "p", ".section-note", ".ip-kicker", ".button",
  ".ip-tile", ".approach-group", ".approach-step", ".ip-service-description li", ".ip-journey li",
  ".education-band a", ".discipline-controls button", ".ip-form label",
  ".ip-contact aside > *", ".ip-case-cover", ".about-photo", ".ip-filterbar",
].join(",");
const FOOT_TARGETS = ".foot-invite, .site-foot > p, .foot-mail, .signature, .foot-links";
// Areas that already have their own animation.
const SKIP = ".jatin-hero, .tech-slider, .job-slide, .ip-intro-row, .work-cover, .ip-form-trap";
const IMAGES = ".about-photo, .ip-case-cover";
const STEP = 80;
const MAX_STAGGER = 6;

function variant(el: HTMLElement) {
  if (el.matches(".signature")) return "letters";
  if (el.matches(IMAGES)) return "image";
  return "rise";
}

// The first page load is server-rendered: wait until React has taken it over before
// touching it, and leave what is already on screen alone so nothing flickers.
let firstLoad = true;

function afterHydration(run: () => void) {
  let idle = 0;
  const go = () => {
    idle = typeof window.requestIdleCallback === "function"
      ? window.requestIdleCallback(run, { timeout: 1200 })
      : window.setTimeout(run, 300);
  };
  if (document.readyState === "complete") go();
  else window.addEventListener("load", go, { once: true });
  return () => {
    window.removeEventListener("load", go);
    if (typeof window.cancelIdleCallback === "function") window.cancelIdleCallback(idle);
    window.clearTimeout(idle);
  };
}

export default function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("js-reveal");
    // Home project cards animate with a scroll timeline where the browser supports it.
    const skip = CSS.supports("animation-timeline: view()") ? `${SKIP}, .work-grid` : SKIP;
    const timers = new Set<number>();

    const io = new IntersectionObserver(
      (entries) => {
        entries
          .filter((e) => e.isIntersecting)
          .map((e) => e.target as HTMLElement)
          .sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1))
          .forEach((el, i) => reveal([el], i));
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );

    // The last rows of the footer can never scroll far enough up to trigger, so
    // reaching the bottom of the page reveals whatever is still waiting.
    const reveal = (els: HTMLElement[], offset = 0) =>
      els.forEach((el, n) => {
        const delay = Math.min(n + offset, MAX_STAGGER) * STEP;
        el.style.setProperty("--reveal-delay", `${delay}ms`);
        el.dataset.revealed = "true";
        io.unobserve(el);
        const timer = window.setTimeout(() => {
          el.dataset.revealed = "done";
          el.style.removeProperty("--reveal-delay");
          timers.delete(timer);
        }, 1500 + delay);
        timers.add(timer);
      });
    const onScroll = () => {
      const bottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;
      if (!bottom) return;
      reveal(
        [...document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-revealed])")].filter(
          (el) => el.getBoundingClientRect().top < window.innerHeight,
        ),
      );
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    // belowFoldOnly: leave anything already on screen as it is.
    const scan = (belowFoldOnly: boolean) => {
      const found = document.querySelectorAll<HTMLElement>(
        `#page-content :is(${PAGE_TARGETS}), .site-foot :is(${FOOT_TARGETS})`,
      );
      for (const el of found) {
        if (el.dataset.revealed) continue;
        if (!el.dataset.reveal) {
          if (el.closest(skip) || el.parentElement?.closest("[data-reveal]")) continue;
          if (belowFoldOnly && el.getBoundingClientRect().top < window.innerHeight) continue;
          el.dataset.reveal = variant(el);
        }
        io.observe(el);
      }
    };

    const content = document.getElementById("page-content");
    let pending = 0;
    const mo = new MutationObserver(() => {
      window.clearTimeout(pending);
      // Content added later (filters, tabs) only animates if it is still below the fold.
      pending = window.setTimeout(() => scan(true), 120);
    });
    const start = (belowFoldOnly: boolean) => {
      scan(belowFoldOnly);
      if (content) mo.observe(content, { childList: true, subtree: true });
    };

    let cancelStart = () => {};
    if (firstLoad) cancelStart = afterHydration(() => { firstLoad = false; start(true); });
    else start(false);

    return () => {
      cancelStart();
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
      mo.disconnect();
      window.clearTimeout(pending);
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, [pathname]);

  return null;
}
