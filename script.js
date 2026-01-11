gsap.registerPlugin(ScrollTrigger);

/* Respect reduced motion */
const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

/* HERO TIMELINE */
if (!prefersReducedMotion) {
  const heroTimeline = gsap.timeline();

  heroTimeline
    .from(".title", {
      y: 50,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
    })
    .from(
      ".subtitle",
      {
        y: 30,
        opacity: 0,
        duration: 0.8,
      },
      "-=0.5"
    );
}

/* HOVER INTERACTIONS */
document.querySelectorAll(".card").forEach((card) => {
  card.addEventListener("mouseenter", () => {
    gsap.to(card, {
      scale: 1.1,
      duration: 0.3,
      ease: "power2.out",
    });
  });

  card.addEventListener("mouseleave", () => {
    gsap.to(card, {
      scale: 1,
      duration: 0.3,
      ease: "power2.out",
    });
  });
});

/* SCROLL-TRIGGERED ANIMATIONS */
gsap.utils.toArray(".reveal").forEach((el) => {
  gsap.from(el, {
    scrollTrigger: {
      trigger: el,
      start: "top 80%",
    },
    y: 40,
    opacity: 0,
    duration: 1,
    ease: "power3.out",
  });
});
