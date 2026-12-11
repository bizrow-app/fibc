//water drops
gsap.from("#drop1", {
    duration: 1, // Animation duration in seconds
    y: "-100%", // Initial position above the viewport
    ease: "linear", // Easing function (you can choose a different one)
    repeat: -1, // Repeat the animation infinitely
  });
  gsap.from("#drop2", { duration: 1, y: "-100%", ease: "linear", repeat: "-1" });
  gsap.from("#drop3", { duration: 1, y: "-100%", ease: "linear", repeat: "-1" });
  gsap.from("#drop4", { duration: 1, y: "-100%", ease: "linear", repeat: "-1" });
  gsap.from("#drop5", { duration: 1, y: "-100%", ease: "linear", repeat: "-1" });
  gsap.from("#drop6", { duration: 1, y: "-100%", ease: "linear", repeat: "-1" });
  gsap.from("#drop7", { duration: 1, y: "-100%", ease: "linear", repeat: "-1" });
  
  //money tree
  gsap.registerPlugin(ScrollTrigger);
  gsap.from("#tree", {
    scale: 0.1,
    ease: "linear",
    scrollTrigger: {
      trigger: "#tree",
      start: "-280% center", // Start the animation when the top of the object reaches the center of the viewport
      end: "900% center", // End the animation when the bottom of the object reaches the center of the viewport
      scrub: 1, // Smoothly animates the property change as you scrol
    },
    duration: 10,
    transformOrigin: "bottom",
  });
  