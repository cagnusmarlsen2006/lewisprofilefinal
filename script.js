gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

gsap.from(".content h1", {
  y: 80,
  opacity: 0,
  duration: 1.2,
  ease: "power4.out"
});

gsap.from(".content p", {
  y: 40,
  opacity: 0,
  delay: 0.3,
  duration: 1,
  ease: "power4.out"
});

gsap.from(".lewis", {
  x: 120,
  opacity: 0,
  duration: 1.5,
  ease: "power4.out"
});

gsap.to(".lewis", {
  y: -15,
  repeat: -1,
  yoyo: true,
  duration: 3,
  ease: "sine.inOut"
});

gsap.to(".lewis-glow", {
  scale: 1.15,
  opacity: 0.8,
  repeat: -1,
  yoyo: true,
  duration: 5.0,
  ease: "sine.inOut"
});

const lewis = document.getElementById("lewis");
const sweep = document.querySelector(".light-sweep");

let glitchTimeline = gsap.timeline({ paused: true });

glitchTimeline
  .to(lewis, { duration: 0.08, className: "lewis glitch" })
  .to(lewis, { duration: 0.08, className: "lewis" });

lewis.addEventListener("mouseenter", () => {
  glitchTimeline.restart();
  gsap.fromTo(sweep,
    { x: "-100%" },
    { x: "100%", duration: 5.0, ease: "power2.out" }
  );
});

document.querySelectorAll(".number").forEach(counter => {
  let target = +counter.getAttribute("data-count");
  gsap.fromTo(counter,
    { innerText: 0 },
    {
      innerText: target,
      duration: 2.5,
      ease: "power3.out",
      snap: { innerText: 1 },
      scrollTrigger: {
        trigger: ".content",
        start: "top+=120 top",
        once: true
      },
      onUpdate: function () {
        counter.innerText = Math.floor(counter.innerText).toLocaleString();
      }
    }
  );
});

document.querySelectorAll(".navbar a").forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    const targetId = link.dataset.target;
    const targetSection = document.getElementById(targetId);
    gsap.to(window, {
      scrollTo: { y: targetSection, offsetY: 80 },
      duration: 1.2,
      ease: "power4.inOut"
    });
  });
});

const path = document.querySelector("#signature-path");
const length = path.getTotalLength();

gsap.set(path, {
  strokeDasharray: length,
  strokeDashoffset: length
});

const signTL = gsap.timeline({ delay: 0.5 });
signTL
  .to(path, { strokeDashoffset: 0, duration: 2.8, ease: "power2.out" })
  .to(path, { filter: "drop-shadow(0 0 14px rgba(255,215,0,0.9))", duration: 0.6 }, "-=0.8")
  .to(".driver-name", { opacity: 1, y: -6, duration: 1, ease: "power3.out" }, "-=0.6");

gsap.from(".navbar", {
  y: -40,
  opacity: 0,
  duration: 1.2,
  ease: "power3.out"
});

ScrollTrigger.create({
  trigger: ".content",
  start: "top+=120 top",
  onEnter: () => {
    document.querySelector(".stats-overlay").classList.add("active");
    gsap.to(".stats-box", { opacity: 1, y: 0, duration: 1.2, ease: "power4.out" });
  },
  onLeaveBack: () => {
    document.querySelector(".stats-overlay").classList.remove("active");
    gsap.to(".stats-box", { opacity: 0, y: 40, duration: 0.6, ease: "power3.in" });
  }
});

gsap.to(".lewis-wrapper", {
  y: -120,
  ease: "none",
  scrollTrigger: {
    trigger: ".content",
    start: "top top",
    end: "bottom top",
    scrub: 1.2
  }
});

gsap.to(".stats-box", {
  y: -80,
  ease: "none",
  scrollTrigger: {
    trigger: ".content",
    start: "top center",
    end: "bottom top",
    scrub: 1
  }
});

/* ===============================
   FLUID CURSOR
================================ */
const dot   = document.querySelector(".cursor-dot");
const ring  = document.querySelector(".cursor-ring");
const trail = document.querySelector(".cursor-trail");

let mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
let pos   = { ...mouse };

const TAIL_COUNT = 8;
const tails = [];

for (let i = 0; i < TAIL_COUNT; i++) {
  const span = document.createElement("span");
  trail.appendChild(span);
  tails.push({ el: span, x: pos.x, y: pos.y });
}

window.addEventListener("mousemove", e => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
  dot.style.transform = `translate(${mouse.x}px, ${mouse.y}px)`;
});

function animateCursor() {
  const dx = mouse.x - pos.x;
  const dy = mouse.y - pos.y;

  pos.x += dx * 0.14;
  pos.y += dy * 0.14;

  const speed = Math.min(Math.sqrt(dx * dx + dy * dy) / 150, 0.4);

  ring.style.transform = `
    translate(${pos.x}px, ${pos.y}px)
    scale(${1 + speed}, ${1 - speed})
  `;

  let prevX = pos.x;
  let prevY = pos.y;

  tails.forEach((t, i) => {
    t.x += (prevX - t.x) * 0.35;
    t.y += (prevY - t.y) * 0.35;
    t.el.style.transform = `translate(${t.x}px, ${t.y}px)`;
    t.el.style.opacity = `${1 - i / TAIL_COUNT}`;
    prevX = t.x;
    prevY = t.y;
  });

  requestAnimationFrame(animateCursor);
}

animateCursor();

document.querySelectorAll("a, button, .lewis").forEach(el => {
  el.addEventListener("mouseenter", () => {
    ring.style.borderColor = "#ffd700";
    ring.style.boxShadow = "0 0 28px rgba(255,215,0,0.8), inset 0 0 14px rgba(255,215,0,0.5)";
  });
  el.addEventListener("mouseleave", () => {
    ring.style.borderColor = "rgba(0,234,255,0.5)";
    ring.style.boxShadow = "0 0 20px rgba(0,234,255,0.35), inset 0 0 10px rgba(0,234,255,0.25)";
  });
});

/* ===============================
   CAREER TIMELINE
================================ */
const road = document.querySelector("#road-fill");
const lengths = road.getTotalLength();

gsap.set(road, {
  strokeDasharray: lengths,
  strokeDashoffset: lengths
});

gsap.to(road, {
  strokeDashoffset: 0,
  scrollTrigger: {
    trigger: ".career-road",
    start: "top 70%",
    end: "bottom bottom",
    scrub: 1.2
  }
});

document.querySelectorAll(".flag").forEach(flag => {
  const cloth = flag.querySelector(".cloth");
  const progress = Number(flag.dataset.progress);

  gsap.fromTo(cloth,
    { scaleX: 0, opacity: 0 },
    {
      scaleX: 1,
      opacity: 1,
      duration: 0.5,
      ease: "power2.out",
      scrollTrigger: {
        trigger: ".career-road",
        start: `${progress * 100}% center`,
        toggleActions: "play none none reverse"
      }
    }
  );

  gsap.to(cloth, {
    rotation: 6,
    transformOrigin: "left center",
    yoyo: true,
    repeat: -1,
    duration: 1,
    ease: "sine.inOut",
    scrollTrigger: {
      trigger: ".career-road",
      start: () => `top+=${progress * 800} center`,
      toggleActions: "play pause resume pause"
    }
  });
});

const card = document.querySelector(".achievement-card");
const yearEl  = document.querySelector(".ach-year");
const titleEl = document.querySelector(".ach-title");
const descEl  = document.querySelector(".ach-desc");

document.querySelectorAll(".flag").forEach(flag => {
  ScrollTrigger.create({
    trigger: ".career-road",
    start: () => `top+=${flag.dataset.progress * 900} center`,
    onEnter: () => {
      yearEl.textContent  = flag.dataset.year;
      titleEl.textContent = flag.dataset.title;
      descEl.textContent  = flag.dataset.desc;
      gsap.to(card, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" });
    },
    onLeaveBack: () => {
      gsap.to(card, { opacity: 0, y: 30, duration: 0.4, ease: "power2.in" });
    }
  });
});

/* ===============================
   STATS BARS
================================ */
gsap.set(".bar", { height: 0 });
gsap.set(".bar .value", { opacity: 0, y: 12 });

const statsTL = gsap.timeline({
  scrollTrigger: {
    trigger: ".stats-section",
    start: "top top",
    end: "+=600",
    pin: true,
    scrub: true
  }
});

statsTL.to(".bar", {
  height: i => {
    const val = document.querySelectorAll(".bar")[i].dataset.value;
    return (val / 120) * 380 + "px";
  },
  stagger: 0.25,
  ease: "none"
});

document.querySelectorAll(".bar").forEach(bar => {
  const valueEl = bar.querySelector(".value");
  const target  = +bar.dataset.value;

  gsap.fromTo(valueEl,
    { innerText: 0, opacity: 1 },
    {
      innerText: target,
      snap: { innerText: 1 },
      ease: "none",
      scrollTrigger: {
        trigger: ".stats-section",
        start: "top top",
        end: "+=600",
        scrub: true
      },
      onUpdate() {
        valueEl.innerText = Math.floor(valueEl.innerText);
      }
    }
  );
});

/* ===============================
   ACHIEVEMENT CARDS — CLEAN CAROUSEL
================================ */
(function initCardOrbit() {
  const cards = gsap.utils.toArray(".flash-card");
  const total = cards.length;

  const RADIUS = 380;
  const DEPTH  = 220;

  let currentProgress = 0;
  let targetProgress  = 0;
  let prevFrontIndex  = -1;

  function lerp(a, b, t) { return a + (b - a) * t; }

  function positionCards(progress) {
    let frontIndex = 0;
    let maxZ = -Infinity;

    const data = cards.map((card, i) => {
      const baseAngle = (i / total) * Math.PI * 2;
      const angle     = baseAngle + progress * Math.PI * 2;
      const x = Math.cos(angle) * RADIUS;
      const z = Math.sin(angle) * DEPTH;
      if (z > maxZ) { maxZ = z; frontIndex = i; }
      return { card, x, z };
    });

    data.forEach(({ card, x, z }, i) => {
      const isFront    = (i === frontIndex);
      const normalized = (z + DEPTH) / (DEPTH * 2);
      const scale      = isFront ? 1.08 : 0.65 + normalized * 0.15;
      const opacity    = isFront ? 1.00 : 0.18 + normalized * 0.20;
      const blur       = isFront ? 0    : 4 - normalized * 2;
      const zIndex     = Math.round(z + DEPTH + 1);

      card.style.transform =
        `translate(-50%, -50%) translateX(${x}px) translateZ(${z}px) scale(${scale})`;
      card.style.opacity = opacity;
      card.style.zIndex  = zIndex;
      card.style.filter  = blur > 0 ? `blur(${blur}px)` : "";

      card.classList.toggle("glow", isFront);
    });

    if (frontIndex !== prevFrontIndex) {
      if (prevFrontIndex >= 0) {
        const old = cards[prevFrontIndex];
        old.classList.remove("is-front");
        const oldInner = old.querySelector(".card-inner");
        if (oldInner) oldInner.style.transform = "";
      }
      cards[frontIndex].classList.add("is-front");
      prevFrontIndex = frontIndex;
    }
  }

  function tick() {
    currentProgress = lerp(currentProgress, targetProgress, 0.04);
    positionCards(currentProgress);
    requestAnimationFrame(tick);
  }
  tick();

  ScrollTrigger.create({
    trigger: ".achievement-section",
    start: "top top",
    end: "+=2400",
    pin: true,
    onUpdate: self => {
      targetProgress = self.progress;
    }
  });

  positionCards(0);
})();

/* ===============================
   MEDIA GALLERY FILTERS
================================ */
const buttons = document.querySelectorAll(".media-filters button");
const cardsie = document.querySelectorAll(".media-card");

buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    buttons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    const filter = btn.dataset.filter;

    cardsie.forEach(card => {
      const show = filter === "all" || card.dataset.type === filter;
      gsap.to(card, {
        autoAlpha: show ? 1 : 0,
        scale: show ? 1 : 0.9,
        duration: 0.35,
        ease: "power3.out",
        onComplete: () => {
          card.style.pointerEvents = show ? "auto" : "none";
          card.style.position = show ? "relative" : "absolute";
        }
      });
    });
  });
});

gsap.from(".fan-form", {
  opacity: 0,
  y: 40,
  scrollTrigger: {
    trigger: ".fan-form",
    start: "top 80%"
  }
});

document.querySelectorAll(".feed-card").forEach(card => {
  card.addEventListener("click", () => {
    const target = card.dataset.target;
    document.querySelectorAll(".fan-panel").forEach(p => p.classList.remove("active"));
    const panel = document.getElementById(target);
    if (!panel) return;
    panel.classList.add("active");
    gsap.fromTo(panel,
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }
    );
    gsap.to(window, {
      scrollTo: { y: panel, offsetY: 120 },
      duration: 1.1,
      ease: "power4.inOut"
    });
  });
});

gsap.utils.toArray(".media-card").forEach((card, i) => {
  gsap.fromTo(card,
    { y: 80 + i * 10, opacity: 0 },
    {
      y: -40,
      opacity: 1,
      ease: "none",
      scrollTrigger: {
        trigger: card,
        start: "top 90%",
        end: "bottom 40%",
        scrub: true
      }
    }
  );
});

gsap.from(".social-links a", {
  y: 60,
  opacity: 0,
  stagger: 0.15,
  ease: "power3.out",
  scrollTrigger: {
    trigger: ".social-links",
    start: "top 85%"
  }
});

gsap.utils.toArray(".fan-panel").forEach(panel => {
  gsap.from(panel, {
    y: 120,
    opacity: 0,
    ease: "power2.out",
    scrollTrigger: {
      trigger: panel,
      start: "top 85%"
    }
  });
});

gsap.to(".fan-section", {
  backgroundPositionY: "100%",
  ease: "none",
  scrollTrigger: {
    trigger: ".fan-section",
    start: "top bottom",
    end: "bottom top",
    scrub: 0.4
  }
});

/* ===============================
   MOUSE SOUND EFFECTS
================================ */
document.addEventListener("click", e => {
  if (!e.target.closest("a, button, .media-card, .flash-card")) return;
  const clickAudio = new Audio("click.mp3");
  clickAudio.volume = 0.35;
  clickAudio.play();
});

/* ===============================
   PRELOADER + SIGNATURE
================================ */
const outline    = document.querySelector("#lewis-outline");
const text       = document.querySelector("#loader-text");
const preloader  = document.querySelector("#preloader");
const pathlength = outline.getTotalLength();

gsap.set(outline, {
  strokeDasharray: pathlength,
  strokeDashoffset: pathlength
});

const introTL = gsap.timeline({
  onComplete: () => {
    gsap.to(preloader, {
      opacity: 0,
      duration: 0.8,
      ease: "power2.out",
      onComplete: () => {
        preloader.remove();
        document.body.style.overflow = "auto";
        startSignature();
      }
    });
  }
});

introTL
  .to(outline, { strokeDashoffset: 0, duration: 5.5, ease: "power2.out" })
  .to(text, { opacity: 1, y: -6, duration: 1, ease: "power3.out" }, "-=0.8")
  .to(outline, { filter: "drop-shadow(0 0 16px rgba(255,215,0,0.9))", duration: 0.6 });

function startSignature() {
  const path   = document.querySelector("#signature-path");
  const length = path.getTotalLength();

  gsap.set(path, {
    strokeDasharray: length,
    strokeDashoffset: length
  });

  gsap.timeline()
    .to(path, { strokeDashoffset: 0, duration: 2.8, ease: "power2.out" })
    .to(path, { filter: "drop-shadow(0 0 14px rgba(255,215,0,0.9))", duration: 0.6 }, "-=0.8")
    .to(".driver-name", { opacity: 1, y: -6, duration: 1, ease: "power3.out" }, "-=0.6");
}
/* ===============================
   BACKGROUND PEEK TOGGLE
================================ */
const bgToggle    = document.getElementById("bgToggle");
const toggleLabel = document.getElementById("toggleLabel");
const lewisWrapper = document.querySelector(".lewis-wrapper");
const eyeIcon     = document.getElementById("eyeIcon");

let lewisVisible = true;

bgToggle.addEventListener("click", () => {
  lewisVisible = !lewisVisible;

  if (lewisVisible) {
    lewisWrapper.style.transition = "opacity 0.8s ease";
    lewisWrapper.style.opacity = "1";
    toggleLabel.textContent = "Peek Background";
    eyeIcon.innerHTML = `<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                         <circle cx="12" cy="12" r="3"/>`;
  } else {
    lewisWrapper.style.transition = "opacity 0.8s ease";
    lewisWrapper.style.opacity = "0";
    toggleLabel.textContent = "Show Lewis";
    eyeIcon.innerHTML = `<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/>
                         <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/>
                         <line x1="1" y1="1" x2="23" y2="23"/>`;
  }
});