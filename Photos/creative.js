gsap.registerPlugin(ScrollTrigger);

gsap.utils.toArray(".parallax-story").forEach((section) => {
  const content = section.querySelector(".story-content");

  gsap.fromTo(
    content,
    { opacity: 0, y: 80 },
    {
      opacity: 1,
      y: 0,
      duration: 1.2,
      ease: "power2.out",
      scrollTrigger: {
        trigger: section,
        start: "top 70%",
        end: "bottom 30%",
        toggleActions: "play reverse play reverse",
      },
    }
  );

  gsap.to(section, {
    backgroundPositionY: "40%",
    ease: "none",
    scrollTrigger: {
      trigger: section,
      scrub: true,
    },
  });
});
