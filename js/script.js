/* ==========================================================================
   Narendra Kumar Portfolio — Interactive Scripts
   Features: Scroll Progress, Header Shadow, Typing Effect, Animated Counter,
             Network Canvas Background, EN/Hinglish Toggle (localStorage),
             Scroll Reveal, Gallery Filter & Lightbox
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  // 1. Scroll Progress Bar & Header Shadow
  const progressBar = document.querySelector(".scroll-progress");
  const header = document.querySelector(".site-header");

  function handleScroll() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (progressBar && docHeight > 0) {
      progressBar.style.width = `${Math.min(100, (scrollTop / docHeight) * 100)}%`;
    }
    if (header) {
      header.classList.toggle("scrolled", scrollTop > 12);
    }
  }
  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  // 2. Mobile Navigation Toggle
  const menuBtn = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");
  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });
  }

  // 3. English / Hinglish Language Toggle (Saved in localStorage)
  const langButtons = document.querySelectorAll(".lang-btn");
  const savedLang = localStorage.getItem("nk_portfolio_lang") || "en";

  function applyLanguage(lang) {
    document.querySelectorAll("[data-en][data-hi]").forEach((el) => {
      const val = el.getAttribute(lang === "hi" ? "data-hi" : "data-en");
      if (val) el.textContent = val;
    });
    langButtons.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === lang);
    });
    document.documentElement.lang = lang === "hi" ? "hi-Latn" : "en";
    localStorage.setItem("nk_portfolio_lang", lang);
  }

  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });
  applyLanguage(savedLang);

  // 4. Typing Animation (Hero Section)
  const typingEl = document.getElementById("typing-text");
  if (typingEl) {
    const roles = [
      "Block Coordinator — PCI India",
      "Community Health & Outreach Professional",
      "Family Planning & RCH Specialist",
      "Community Mobilization Leader"
    ];
    let roleIdx = 0;
    let charIdx = 0;
    let deleting = false;

    function typeLoop() {
      const current = roles[roleIdx];
      if (!deleting) {
        typingEl.textContent = current.slice(0, charIdx + 1);
        charIdx++;
        if (charIdx === current.length) {
          deleting = true;
          setTimeout(typeLoop, 1800);
          return;
        }
        setTimeout(typeLoop, 62);
      } else {
        typingEl.textContent = current.slice(0, charIdx - 1);
        charIdx--;
        if (charIdx === 0) {
          deleting = false;
          roleIdx = (roleIdx + 1) % roles.length;
          setTimeout(typeLoop, 320);
          return;
        }
        setTimeout(typeLoop, 34);
      }
    }
    typeLoop();
  }

  // 5. Scroll Reveal Animation
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    revealItems.forEach((el) => revealObserver.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add("visible"));
  }

  // 6. Animated Counter for Numbers
  const counters = document.querySelectorAll("[data-count]");
  if (counters.length > 0 && "IntersectionObserver" in window) {
    const counterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = parseInt(el.dataset.count, 10);
          const suffix = el.dataset.suffix || "";
          const prefix = el.dataset.prefix || "";
          let current = 0;
          const step = Math.max(1, Math.ceil(target / 40));
          const timer = setInterval(() => {
            current += step;
            if (current >= target) {
              el.textContent = `${prefix}${target}${suffix}`;
              clearInterval(timer);
            } else {
              el.textContent = `${prefix}${current}${suffix}`;
            }
          }, 28);
          counterObserver.unobserve(el);
        });
      },
      { threshold: 0.3 }
    );
    counters.forEach((c) => counterObserver.observe(c));
  }

  // 7. Subtle Animated Network Background on Hero Canvas
  const canvas = document.getElementById("hero-canvas");
  if (canvas && canvas.getContext) {
    const ctx = canvas.getContext("2d");
    let width, height, particles;

    function initCanvas() {
      width = canvas.width = canvas.parentElement.offsetWidth;
      height = canvas.height = canvas.parentElement.offsetHeight;
      const count = Math.min(42, Math.floor((width * height) / 18000));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        r: Math.random() * 2 + 1.5
      }));
    }

    function drawCanvas() {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(13, 148, 136, 0.45)";
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 115) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(15, 42, 68, ${0.12 * (1 - dist / 115)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(drawCanvas);
    }

    initCanvas();
    drawCanvas();
    window.addEventListener("resize", initCanvas);
  }

  // 8. Gallery Category Filter
  const filterButtons = document.querySelectorAll(".filter-btn");
  const galleryItems = document.querySelectorAll(".gallery-item");
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      galleryItems.forEach((item) => {
        const cat = item.dataset.category;
        item.style.display = filter === "all" || cat === filter ? "block" : "none";
      });
    });
  });

  // 9. Lightbox Popup
  const lightbox = document.getElementById("lightbox");
  const lightboxBody = document.getElementById("lightbox-body");
  const lightboxClose = document.getElementById("lightbox-close");

  if (lightbox && lightboxBody) {
    galleryItems.forEach((item) => {
      item.addEventListener("click", () => {
        const img = item.querySelector("img");
        const title = item.querySelector("h3")?.textContent || "";
        const sub = item.querySelector(".gallery-caption span")?.textContent || "";
        if (img) {
          lightboxBody.innerHTML = `<img src="${img.src}" alt="${img.alt}"><h3 style="color:#0F2A44;">${title}</h3><p style="color:#64748B;font-size:0.9rem;">${sub}</p>`;
        } else {
          lightboxBody.innerHTML = `<div style="padding:36px 16px;color:#0F2A44;"><h3>${title}</h3><p style="color:#64748B;margin-top:8px;">Photo slot ready — apni photo <code>images/</code> folder me upload karein.</p></div>`;
        }
        lightbox.classList.add("open");
      });
    });
    if (lightboxClose) {
      lightboxClose.addEventListener("click", () => lightbox.classList.remove("open"));
    }
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) lightbox.classList.remove("open");
    });
  }
});
