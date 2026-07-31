// Header scroll state
const header = document.getElementById("siteHeader");
window.addEventListener(
  "scroll",
  () => {
    header.classList.toggle("scrolled", window.scrollY > 40);
  },
  { passive: true },
);

// Mobile drawer
const menuToggle = document.getElementById("menuToggle");
const drawer = document.getElementById("mobileDrawer");
menuToggle.addEventListener("click", () => {
  const open = drawer.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", open);
  menuToggle.textContent = open ? "✕" : "☰";
});
drawer.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    drawer.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  }),
);

// Portfolio filtering
const filterBtns = document.querySelectorAll(".filter-btn");
const galleryItems = document.querySelectorAll(".g-item");
filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const filter = btn.dataset.filter;
    galleryItems.forEach((item) => {
      const show = filter === "all" || item.dataset.cat === filter;
      item.classList.toggle("hidden", !show);
    });
  });
});

// Floating CTA toggle
const floatCta = document.getElementById("floatCta");
const floatMain = document.getElementById("floatMain");
floatMain.addEventListener("click", () => floatCta.classList.toggle("open"));
document.addEventListener("click", (e) => {
  if (!floatCta.contains(e.target)) floatCta.classList.remove("open");
});

// Contact form (demo submit)
const form = document.getElementById("contactForm");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const btn = form.querySelector(".form-submit");
  btn.textContent = "Upit poslan ✓";
  btn.style.background = "var(--gold-light)";
  setTimeout(() => {
    form.reset();
    btn.textContent = "Pošaljite upit";
    btn.style.background = "";
  }, 2600);
});
