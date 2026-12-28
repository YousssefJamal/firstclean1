/* فرست كلين | FIRST CLEAN — shared behaviour. Vanilla JS, progressive enhancement. */
"use strict";
document.documentElement.classList.add("js");

/* CONFIG — single source for contact data.
   PLACEHOLDER: domain is not confirmed yet; canonical/OG/schema URLs in the
   HTML still use https://example.com until the real domain is supplied. */
const CONFIG = {
  brand: "فرست كلين",
  phoneDisplay: "011 12108011",
  phoneIntl: "+201112108011",
  whatsapp: "201112108011",
};


/* ---------- Header shadow ---------- */
const header = document.querySelector(".site-header");
if (header) {
  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

/* ---------- Mobile menu ---------- */
const menuBtn = document.querySelector(".menu-btn");
const mobileNav = document.getElementById("mobile-nav");
if (menuBtn && mobileNav) {
  const setMenu = (open) => {
    mobileNav.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "إغلاق القائمة" : "افتح القائمة");
  };
  menuBtn.addEventListener("click", () =>
    setMenu(!mobileNav.classList.contains("open")));
  mobileNav.addEventListener("click", (e) => {
    if (e.target.closest("a")) setMenu(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && mobileNav.classList.contains("open")) {
      setMenu(false);
      menuBtn.focus();
    }
  });
}

/* ---------- Services dropdown (touch / keyboard) ---------- */
document.querySelectorAll(".nav-drop").forEach((drop) => {
  const btn = drop.querySelector(".nav-drop-btn");
  if (!btn) return;
  btn.addEventListener("click", () => {
    const open = drop.classList.toggle("open");
    btn.setAttribute("aria-expanded", String(open));
  });
  document.addEventListener("click", (e) => {
    if (!drop.contains(e.target)) {
      drop.classList.remove("open");
      btn.setAttribute("aria-expanded", "false");
    }
  });
  drop.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      drop.classList.remove("open");
      btn.setAttribute("aria-expanded", "false");
      btn.focus();
    }
  });
});

/* ---------- Reveal on scroll ---------- */
const revealEls = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        en.target.classList.add("in");
        io.unobserve(en.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("in"));
}

/* ---------- Before / after slider ---------- */
document.querySelectorAll(".ba").forEach((ba) => {
  const range = ba.querySelector('input[type="range"]');
  if (!range) return;
  const apply = () => {
    ba.style.setProperty("--pos", range.value + "%");
    range.setAttribute("aria-valuetext",
      "الصورة قبل التنظيف ظاهرة بنسبة " + range.value + " بالمئة");
  };
  range.addEventListener("input", apply);
  apply();
});

/* ---------- Footer year ---------- */
document.querySelectorAll("[data-year]").forEach((el) => {
  el.textContent = new Date().getFullYear();
});
