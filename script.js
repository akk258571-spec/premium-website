"use strict";

const root = document.documentElement;
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-nav");
const desktopQuery = window.matchMedia("(min-width: 761px)");

if (menuButton && navigation) {
  const closeMenu = ({ restoreFocus = false } = {}) => {
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Открыть меню");
    navigation.classList.remove("is-open");

    if (restoreFocus) {
      menuButton.focus();
    }
  };

  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";

    if (isOpen) {
      closeMenu();
      return;
    }

    menuButton.setAttribute("aria-expanded", "true");
    menuButton.setAttribute("aria-label", "Закрыть меню");
    navigation.classList.add("is-open");
  });

  navigation.querySelectorAll("a[href^='#']").forEach((link) => {
    link.addEventListener("click", () => {
      const targetId = link.getAttribute("href")?.slice(1);
      const target = targetId ? document.getElementById(targetId) : null;

      closeMenu();

      if (target instanceof HTMLElement) {
        target.focus({ preventScroll: true });
      }
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
      closeMenu({ restoreFocus: true });
    }
  });

  document.addEventListener("pointerdown", (event) => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    const clickedInsideMenu = navigation.contains(event.target) || menuButton.contains(event.target);

    if (isOpen && !clickedInsideMenu) {
      closeMenu();
    }
  });

  document.addEventListener("focusin", (event) => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    const focusInsideMenu = navigation.contains(event.target) || menuButton.contains(event.target);

    if (isOpen && !focusInsideMenu) {
      closeMenu();
    }
  });

  desktopQuery.addEventListener("change", (event) => {
    if (event.matches) {
      closeMenu();
    }
  });
}

const year = document.querySelector("#year");
if (year) {
  year.textContent = String(new Date().getFullYear());
}

const revealItems = document.querySelectorAll(".reveal");
const reduceMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

if (reduceMotionQuery.matches || !("IntersectionObserver" in window)) {
  revealItems.forEach((item) => item.classList.add("is-visible"));
} else {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: "0px 0px -24px 0px",
  });

  revealItems.forEach((item) => revealObserver.observe(item));

  reduceMotionQuery.addEventListener("change", (event) => {
    if (event.matches) {
      revealObserver.disconnect();
      revealItems.forEach((item) => item.classList.add("is-visible"));
    }
  });
}

if (menuButton && navigation) {
  root.classList.add("js");
}
