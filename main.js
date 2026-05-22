function initReveal() {
  document.documentElement.classList.add("is-ready");
}

function initPortraitGallery() {
  const gallery = document.querySelector("[data-gallery]");
  if (!gallery) return;

  const main = gallery.querySelector(".portrait-main");
  const mainImage = gallery.querySelector("[data-main-image]");
  const mainIndex = gallery.querySelector("[data-main-index]");
  const mainTitle = gallery.querySelector("[data-main-title]");
  const mainCopy = gallery.querySelector("[data-main-copy]");
  const cards = Array.from(gallery.querySelectorAll(".portrait-card"));

  cards.forEach((card) => {
    card.addEventListener("click", () => {
      if (card.classList.contains("is-active")) return;

      cards.forEach((item) => item.classList.remove("is-active"));
      card.classList.add("is-active");
      main.classList.add("is-changing");

      window.setTimeout(() => {
        mainImage.src = card.dataset.src;
        mainIndex.textContent = card.dataset.index;
        mainTitle.textContent = card.dataset.title;
        mainCopy.textContent = card.dataset.copy;
        main.classList.toggle("is-motion", card.classList.contains("motion-card"));
        main.classList.remove("is-changing");
      }, 260);
    });
  });
}

function initScrollReveal() {
  const items = Array.from(document.querySelectorAll(".reveal-on-scroll"));
  if (!items.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.16, rootMargin: "0px 0px -8% 0px" },
  );

  items.forEach((item) => observer.observe(item));
}

function initSoftParallax() {
  const targets = Array.from(document.querySelectorAll(".story-image img, .memory-card img, .life-tile img"));
  if (!targets.length) return;

  let ticking = false;
  const update = () => {
    const viewport = window.innerHeight || 1;
    targets.forEach((img) => {
      const rect = img.getBoundingClientRect();
      const progress = (rect.top + rect.height / 2 - viewport / 2) / viewport;
      const offset = Math.max(-14, Math.min(14, progress * -18));
      img.style.setProperty("--parallax-y", `${offset}px`);
    });
    ticking = false;
  };

  const request = () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(update);
  };

  window.addEventListener("scroll", request, { passive: true });
  window.addEventListener("resize", request);
  request();
}

initPortraitGallery();
initScrollReveal();
initSoftParallax();
window.requestAnimationFrame(initReveal);
