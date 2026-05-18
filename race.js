gsap.from(".hero-content h1", {
  y: 80,
  opacity: 0,
  duration: 1.2,
  ease: "power4.out"
});

gsap.from(".hero-content p", {
  y: 40,
  opacity: 0,
  delay: 0.3,
  duration: 1,
  ease: "power4.out"
});

gsap.from(".timeline-item", {
  opacity: 0,
  y: 40,
  stagger: 0.2,
  scrollTrigger: {
    trigger: ".race-timeline",
    start: "top 70%"
  }
});

gsap.from(".media-card", {
  scale: 0.9,
  opacity: 0,
  stagger: 0.15,
  scrollTrigger: {
    trigger: ".race-media",
    start: "top 75%"
  }
});
