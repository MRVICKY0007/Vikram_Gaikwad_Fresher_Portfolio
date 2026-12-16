const menuButton = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");
const navWrap = document.querySelector(".nav-wrap");
const photoInput = document.querySelector("#profile-photo");
const photoPreview = document.querySelector("#profile-preview");
const photoPlaceholder = document.querySelector("#profile-placeholder");
const removePhotoButton = document.querySelector("#remove-photo");
const themeButton = document.querySelector(".theme-btn");
const themeIcon = document.querySelector(".theme-icon");
const scrollTopButton = document.querySelector(".scroll-top");

const savedTheme = localStorage.getItem("portfolio-theme");
if (savedTheme === "light") {
  document.body.classList.add("light");
  themeIcon.textContent = "☀";
}

themeButton.addEventListener("click", () => {
  const isLight = document.body.classList.toggle("light");
  themeIcon.textContent = isLight ? "☀" : "◐";
  localStorage.setItem("portfolio-theme", isLight ? "light" : "dark");
});

menuButton.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuButton.classList.toggle("open", isOpen);
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuButton.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

photoInput.addEventListener("change", () => {
  const file = photoInput.files?.[0];
  if (!file) return;

  const reader = new FileReader();
  reader.addEventListener("load", () => {
    photoPreview.src = reader.result;
    photoPreview.hidden = false;
    photoPlaceholder.hidden = true;
    removePhotoButton.disabled = false;
  });
  reader.readAsDataURL(file);
});

removePhotoButton.addEventListener("click", () => {
  photoInput.value = "";
  photoPreview.removeAttribute("src");
  photoPreview.hidden = true;
  photoPlaceholder.hidden = false;
  removePhotoButton.disabled = true;
});

document.querySelectorAll(".filter-btn").forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    document.querySelectorAll(".filter-btn").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");

    document.querySelectorAll(".project-card").forEach((card) => {
      const categories = card.dataset.category || "";
      card.classList.toggle("hidden", filter !== "all" && !categories.includes(filter));
    });
  });
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    document.querySelectorAll(".nav-links > a").forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
    });
  });
}, { rootMargin: "-35% 0px -55% 0px" });

document.querySelectorAll("main section[id]").forEach((section) => sectionObserver.observe(section));

const animateCounter = (element) => {
  const target = Number(element.dataset.count);
  const duration = 900;
  const started = performance.now();
  const tick = (now) => {
    const progress = Math.min((now - started) / duration, 1);
    element.textContent = String(Math.round(target * (1 - Math.pow(1 - progress, 3))));
    if (progress < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
};

const stats = document.querySelector(".hero-stats");
const statsObserver = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting) {
    document.querySelectorAll("[data-count]").forEach(animateCounter);
    statsObserver.disconnect();
  }
}, { threshold: 0.5 });
statsObserver.observe(stats);

const words = ["Python Developer", "AI & ML Enthusiast", "Data Science Learner"];
const typewriter = document.querySelector("#typewriter");
let wordIndex = 0;
let characterIndex = words[0].length;
let deleting = true;

function typeLoop() {
  const word = words[wordIndex];
  typewriter.textContent = word.slice(0, characterIndex);

  if (!deleting && characterIndex < word.length) {
    characterIndex += 1;
  } else if (!deleting) {
    deleting = true;
    setTimeout(typeLoop, 1400);
    return;
  } else if (characterIndex > 0) {
    characterIndex -= 1;
  } else {
    deleting = false;
    wordIndex = (wordIndex + 1) % words.length;
  }

  setTimeout(typeLoop, deleting ? 42 : 78);
}

setTimeout(typeLoop, 1200);

window.addEventListener("scroll", () => {
  navWrap.classList.toggle("scrolled", window.scrollY > 24);
  scrollTopButton.classList.toggle("visible", window.scrollY > 520);
}, { passive: true });

document.querySelector("#year").textContent = new Date().getFullYear();
