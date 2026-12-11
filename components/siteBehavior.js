import { useEffect } from "react";
const scripts = {
  bootstrap:
    "/vendor/cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/js/bootstrap.bundle.min.js",
  gsap: "/vendor/cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js",
  scroll:
    "/vendor/cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js",
  typed: "/vendor/unpkg.com/typed.js@2.1.0/dist/typed.umd.js",
};
const cache = new Map();
function load(src) {
  if (!cache.has(src))
    cache.set(
      src,
      new Promise((resolve, reject) => {
        const el = document.createElement("script");
        el.src = src;
        el.onload = resolve;
        el.onerror = reject;
        document.head.appendChild(el);
      }),
    );
  return cache.get(src);
}
export function useSiteBehavior({ home }) {
  useEffect(() => {
    let active = true,
      typing,
      context;
    load(scripts.bootstrap).catch(console.error);
    if (!home) return;
    const nav = document.querySelector(".navbar");
    function onScroll() {
      nav?.classList.toggle("fixed-top", window.scrollY > 50);
      nav?.classList.toggle("navbar-scroll", window.scrollY > 50);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    load(scripts.typed)
      .then(() => {
        if (active)
          typing = new window.Typed("#typed2", {
            strings: [
              "FINANCIAL SERVICES",
              "TAXATION SERVICES",
              "BPO SERVICES",
              "ADVISORY SERVICES",
            ],
            typeSpeed: 40,
            backSpeed: 0,
            fadeOut: true,
            loop: true,
          });
      })
      .catch(console.error);
    load(scripts.gsap)
      .then(() => load(scripts.scroll))
      .then(() => {
        if (!active) return;
        const { gsap, ScrollTrigger } = window;
        gsap.registerPlugin(ScrollTrigger);
        context = gsap.context(() => {
          for (let i = 1; i <= 7; i++)
            gsap.from("#drop" + i, {
              duration: 1,
              y: "-100%",
              ease: "linear",
              repeat: -1,
            });
          gsap.from("#tree", {
            scale: 0.1,
            ease: "linear",
            scrollTrigger: {
              trigger: "#tree",
              start: "-280% center",
              end: "900% center",
              scrub: 1,
            },
            duration: 10,
            transformOrigin: "bottom",
          });
        });
      })
      .catch(console.error);
    return () => {
      active = false;
      window.removeEventListener("scroll", onScroll);
      typing?.destroy();
      context?.revert();
    };
  }, [home]);
}
export function handleContactSubmit(event) {
  event.preventDefault();
  const fields = new FormData(event.currentTarget);
  const subject = "Website enquiry from " + fields.get("name");
  const body =
    "Name: " +
    fields.get("name") +
    "\nEmail: " +
    fields.get("email") +
    "\n\n" +
    fields.get("message");
  window.location.href =
    "mailto:info@finaccbc.com?subject=" +
    encodeURIComponent(subject) +
    "&body=" +
    encodeURIComponent(body);
}
