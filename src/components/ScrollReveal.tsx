"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const EXCLUDED_SELECTOR =
  "[data-no-reveal], [role='dialog'], dialog, form, table, [data-reveal], .fade-up";

function isRevealable(el: HTMLElement): boolean {
  if (el.hasAttribute("data-reveal")) return false;
  if (el.closest(EXCLUDED_SELECTOR)) return false;
  if (el.parentElement?.closest("[data-reveal]")) return false;
  const style = getComputedStyle(el);
  if (["absolute", "fixed", "sticky"].includes(style.position)) return false;
  if (style.display === "none" || style.visibility === "hidden") return false;
  const rect = el.getBoundingClientRect();
  return rect.width >= 24 && rect.height >= 24;
}

export function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;

    const root = document.documentElement;
    root.classList.add("reveal-ready");

    let observer: IntersectionObserver | null = null;
    let mutationObserver: MutationObserver | null = null;
    let debounceTimer: ReturnType<typeof setTimeout> | null = null;
    const marked: HTMLElement[] = [];

    const showElement = (el: HTMLElement) => {
      if (el.classList.contains("is-visible")) return;
      el.classList.add("is-visible");
      observer?.unobserve(el);
    };

    const checkVisible = () => {
      for (const el of marked) {
        if (el.classList.contains("is-visible")) continue;
        if (el.getBoundingClientRect().top < window.innerHeight - 40) {
          showElement(el);
        }
      }
    };

    const scheduleCheck = () => checkVisible();

    const onTransitionEnd = (event: TransitionEvent) => {
      if (event.propertyName !== "transform") return;
      const el = event.currentTarget as HTMLElement;
      if (!el.classList.contains("is-visible")) return;
      el.classList.add("revealed");
      el.style.transitionDelay = "";
    };

    const reveal = () => {
      const main = document.querySelector("main");
      if (!main) return;

      const containers: HTMLElement[] = [];
      const sections = Array.from(main.querySelectorAll<HTMLElement>("section"));
      if (pathname === "/" && sections.length > 1) sections.shift();

      if (sections.length) {
        for (const section of sections) {
          containers.push(
            ...Array.from(section.querySelectorAll<HTMLElement>(".container-page")),
          );
        }
      } else {
        containers.push(
          ...Array.from(main.querySelectorAll<HTMLElement>(".container-page")),
        );
        if (!containers.length) containers.push(main);
      }

      const footerContainer = document
        .querySelector("footer")
        ?.querySelector<HTMLElement>(".container-page");
      if (footerContainer) containers.push(footerContainer);

      const groups = new Map<Element, HTMLElement[]>();
      const addGroup = (parent: Element, items: HTMLElement[]) => {
        const list = groups.get(parent) ?? [];
        for (const item of items) list.push(item);
        groups.set(parent, list);
      };

      for (const container of containers) {
        const children = Array.from(container.children).filter(
          (child): child is HTMLElement => child instanceof HTMLElement,
        );
        for (const child of children) {
          const style = getComputedStyle(child);
          const inner = Array.from(child.children).filter(
            (node): node is HTMLElement => node instanceof HTMLElement,
          );
          const expandable =
            (style.display === "grid" || style.display === "flex") &&
            inner.length >= 2 &&
            !child.matches("form, table, thead, tbody, tr, nav, .fixed");
          if (expandable) addGroup(child, inner);
          else addGroup(container, [child]);
        }
      }

      for (const items of groups.values()) {
        items.forEach((el, index) => {
          if (!isRevealable(el)) return;
          el.style.transitionDelay = `${Math.min(index, 6) * 70}ms`;
          el.setAttribute("data-reveal", "");
          el.addEventListener("transitionend", onTransitionEnd);
          marked.push(el);
          observer?.observe(el);
        });
      }
    };

    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) showElement(entry.target as HTMLElement);
        }
      },
      { threshold: 0.06, rootMargin: "0px 0px -40px 0px" },
    );

    reveal();
    checkVisible();

    window.addEventListener("scroll", scheduleCheck, { passive: true });
    window.addEventListener("resize", scheduleCheck, { passive: true });

    const main = document.querySelector("main");
    if (main) {
      mutationObserver = new MutationObserver(() => {
        if (debounceTimer) clearTimeout(debounceTimer);
        debounceTimer = setTimeout(() => {
          reveal();
          checkVisible();
        }, 120);
      });
      mutationObserver.observe(main, { childList: true, subtree: true });
    }

    return () => {
      root.classList.remove("reveal-ready");
      observer?.disconnect();
      mutationObserver?.disconnect();
      window.removeEventListener("scroll", scheduleCheck);
      window.removeEventListener("resize", scheduleCheck);
      if (debounceTimer) clearTimeout(debounceTimer);
      for (const el of marked) {
        el.removeAttribute("data-reveal");
        el.classList.remove("is-visible", "revealed");
        el.style.transitionDelay = "";
        el.removeEventListener("transitionend", onTransitionEnd);
      }
    };
  }, [pathname]);

  return null;
}
