gsap.registerPlugin(ScrollToPlugin);

const sections = document.querySelectorAll("section");
let current = 0;
let isScrolling = false;

function goTo(index) {
  if (isScrolling || index < 0 || index >= sections.length) return;
  isScrolling = true;
  current = index;

  gsap.to(window, {
    scrollTo: sections[index],
    duration: 0.9,
    ease: "power2.inOut",
    onComplete: () => {
      isScrolling = false;
    },
  });
}

window.addEventListener(
  "wheel",
  (e) => {
    e.preventDefault();
    if (e.deltaY > 0) goTo(current + 1);
    else goTo(current - 1);
  },
  { passive: false },
);
