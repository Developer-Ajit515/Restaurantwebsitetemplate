/* =========================================================
   RestaurantPro — Main Script
   1. Preloader   2. Sticky Header + Mobile Nav   3. Scrollspy
   4. Scroll Reveal (IntersectionObserver)  5. Animated Counters
   6. Menu Tabs   7. Testimonial Slider   8. Gallery Lightbox
   9. Reservation Form   10. Newsletter Form   11. Back To Top
   ========================================================= */
(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", init);
  window.addEventListener("load", () => {
    const preloader = document.getElementById("preloader");
    if (preloader) {
      preloader.classList.add("loaded");
      setTimeout(() => preloader.remove(), 700);
    }
  });

  function init() {
    initHeader();
    initMobileNav();
    initScrollspy();
    initReveal();
    initCounters();
    initMenuTabs();
    initTestimonialSlider();
    initGallery();
    initReservationForm();
    initNewsletterForm();
    initBackToTop();
    initSmoothAnchors();
    document.getElementById("year").textContent = new Date().getFullYear();
  }

  /* ---------- 2. Sticky Header ---------- */
  function initHeader() {
    const header = document.getElementById("siteHeader");
    if (!header) return;
    const toggle = () => {
      if (window.scrollY > 60) header.classList.add("scrolled");
      else header.classList.remove("scrolled");
    };
    toggle();
    window.addEventListener("scroll", toggle, { passive: true });
  }

  function initMobileNav() {
    const hamburger = document.getElementById("hamburger");
    const nav = document.getElementById("mainNav");
    if (!hamburger || !nav) return;

    hamburger.addEventListener("click", () => {
      hamburger.classList.toggle("active");
      nav.classList.toggle("open");
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        hamburger.classList.remove("active");
        nav.classList.remove("open");
      });
    });
  }

  /* ---------- 3. Scrollspy (active nav link) ---------- */
  function initScrollspy() {
    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".nav-link");
    if (!sections.length || !navLinks.length) return;

    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navLinks.forEach((link) => {
              link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
            });
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach((sec) => spy.observe(sec));
  }

  /* ---------- 4. Scroll Reveal ---------- */
  function initReveal() {
    const items = document.querySelectorAll(".reveal");
    if (!items.length) return;

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const delay = entry.target.getAttribute("data-delay") || 0;
            entry.target.style.transitionDelay = `${delay}ms`;
            entry.target.classList.add("in-view");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
    );

    items.forEach((item) => observer.observe(item));
  }

  /* ---------- 5. Animated Counters ---------- */
  function initCounters() {
    const counters = document.querySelectorAll(".stat-num");
    if (!counters.length) return;

    const animateCounter = (el) => {
      const target = parseInt(el.getAttribute("data-count"), 10) || 0;
      const duration = 1800;
      const start = performance.now();

      const step = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3); // ease-out-cubic
        el.textContent = Math.floor(eased * target).toLocaleString();
        if (progress < 1) requestAnimationFrame(step);
        else el.textContent = target.toLocaleString();
      };
      requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.6 }
    );

    counters.forEach((c) => observer.observe(c));
  }

  /* ---------- 6. Menu Tabs ---------- */
  function initMenuTabs() {
    const tabBtns = document.querySelectorAll(".tab-btn");
    const panels = document.querySelectorAll(".menu-panel");
    if (!tabBtns.length) return;

    tabBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.getAttribute("data-tab");

        tabBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        panels.forEach((panel) => {
          panel.classList.toggle("active", panel.getAttribute("data-panel") === target);
        });

        // re-trigger reveal animation for newly shown items
        const activePanel = document.querySelector(`.menu-panel[data-panel="${target}"]`);
        if (activePanel) {
          activePanel.querySelectorAll(".menu-item").forEach((item, i) => {
            item.style.animation = "none";
            void item.offsetWidth;
            item.style.animation = `fadeInUpKey .5s ease ${i * 0.06}s both`;
          });
        }
      });
    });
  }

  /* ---------- 7. Testimonial Slider ---------- */
  function initTestimonialSlider() {
    const slides = document.querySelectorAll(".testimonial-slide");
    const dotsWrap = document.getElementById("testimonialDots");
    const prevBtn = document.getElementById("testimonialPrev");
    const nextBtn = document.getElementById("testimonialNext");
    if (!slides.length || !dotsWrap) return;

    let current = 0;
    let timer = null;

    slides.forEach((_, i) => {
      const dot = document.createElement("span");
      dot.addEventListener("click", () => goTo(i));
      dotsWrap.appendChild(dot);
    });
    const dots = dotsWrap.querySelectorAll("span");

    function render() {
      slides.forEach((s, i) => s.classList.toggle("active", i === current));
      dots.forEach((d, i) => d.classList.toggle("active", i === current));
    }

    function goTo(i) {
      current = (i + slides.length) % slides.length;
      render();
      resetTimer();
    }

    function next() { goTo(current + 1); }
    function prev() { goTo(current - 1); }

    function resetTimer() {
      clearInterval(timer);
      timer = setInterval(next, 6000);
    }

    nextBtn && nextBtn.addEventListener("click", next);
    prevBtn && prevBtn.addEventListener("click", prev);

    render();
    resetTimer();
  }

  /* ---------- 8. Gallery Lightbox ---------- */
  function initGallery() {
    const items = document.querySelectorAll(".gallery-item img");
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightboxImg");
    const closeBtn = document.getElementById("lightboxClose");
    if (!items.length || !lightbox) return;

    items.forEach((img) => {
      img.addEventListener("click", () => {
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightbox.classList.add("show");
        document.body.style.overflow = "hidden";
      });
    });

    function close() {
      lightbox.classList.remove("show");
      document.body.style.overflow = "";
    }

    closeBtn && closeBtn.addEventListener("click", close);
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) close();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") close();
    });
  }

  /* ---------- 9. Reservation Form ---------- */
  function initReservationForm() {
    const form = document.getElementById("reservationForm");
    const successMsg = document.getElementById("formSuccess");
    if (!form) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      form.classList.add("loading");
      successMsg.classList.remove("show");

      // Simulated submit — replace with a real backend/API call to process reservations.
      setTimeout(() => {
        form.classList.remove("loading");
        successMsg.classList.add("show");
        form.reset();
        setTimeout(() => successMsg.classList.remove("show"), 6000);
      }, 1400);
    });
  }

  /* ---------- 10. Newsletter Form ---------- */
  function initNewsletterForm() {
    const form = document.getElementById("newsletterForm");
    if (!form) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = form.querySelector("input");
      const btn = form.querySelector("button");
      const original = btn.innerHTML;

      btn.innerHTML = '<i class="fa-solid fa-check"></i> Subscribed';
      input.value = "";

      setTimeout(() => (btn.innerHTML = original), 2500);
    });
  }

  /* ---------- 11. Back To Top ---------- */
  function initBackToTop() {
    const btn = document.getElementById("backToTop");
    if (!btn) return;

    window.addEventListener(
      "scroll",
      () => btn.classList.toggle("show", window.scrollY > 500),
      { passive: true }
    );

    btn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }

  /* ---------- Smooth anchor scrolling with header offset ---------- */
  function initSmoothAnchors() {
    const header = document.getElementById("siteHeader");
    document.querySelectorAll('a[href^="#"]').forEach((link) => {
      link.addEventListener("click", (e) => {
        const id = link.getAttribute("href");
        if (id.length < 2) return;
        const target = document.querySelector(id);
        if (!target) return;
        e.preventDefault();
        const offset = (header ? header.offsetHeight : 0) + 10;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: "smooth" });
      });
    });
  }
})();
