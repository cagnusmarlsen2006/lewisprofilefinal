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

gsap.from(".cause-card", {
  opacity: 0,
  y: 40,
  stagger: 0.2,
  scrollTrigger: {
    trigger: ".change-causes",
    start: "top 70%"
  }
});

gsap.from(".impact-card", {
  opacity: 0,
  y: 40,
  stagger: 0.2,
  scrollTrigger: {
    trigger: ".change-impact",
    start: "top 75%"
  }
});
