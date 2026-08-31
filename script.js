const progress = document.querySelector(".scroll-progress span");
const contactDialog = document.querySelector("#contact-dialog");
const lightbox = document.querySelector("#lightbox");
const revealItems = document.querySelectorAll(".project-index-item, .case-part, .media-story, .closing-layout");

document.body.classList.add("motion-ready");
document.querySelectorAll("[data-ability]").forEach((button) => {
  button.setAttribute("aria-expanded", "false");
  button.addEventListener("mouseenter", () => {
    const panel = button.nextElementSibling;
    if (panel?.hidden) button.click();
  });
  button.addEventListener("click", () => {
    document.querySelectorAll(".ability-evidence").forEach((panel) => {
      if (panel !== button.nextElementSibling) panel.hidden = true;
    });
    document.querySelectorAll("[data-ability]").forEach((item) => {
      if (item !== button) item.setAttribute("aria-expanded", "false");
    });
    const panel = button.nextElementSibling;
    if (panel) {
      panel.hidden = !panel.hidden;
      button.setAttribute("aria-expanded", String(!panel.hidden));
    }
  });
});
document.querySelectorAll('.ability-evidence a[href^="#"]').forEach((link) => {
  link.addEventListener('click', () => {
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    document.querySelectorAll('.evidence-focus').forEach((item) => item.classList.remove('evidence-focus'));
    target.classList.add('evidence-focus');
  });
});
revealItems.forEach((item) => item.setAttribute("data-reveal", ""));

const revealObserver = new IntersectionObserver(
  (entries) => entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("is-visible");
    revealObserver.unobserve(entry.target);
  }),
  { threshold: 0.1, rootMargin: "0px 0px -5%" },
);
revealItems.forEach((item) => revealObserver.observe(item));

document.querySelectorAll("[data-contact-open]").forEach((button) => {
  button.addEventListener("click", () => contactDialog?.showModal());
});
contactDialog?.querySelector("[data-contact-close]")?.addEventListener("click", () => contactDialog.close());
contactDialog?.addEventListener("click", (event) => event.target === contactDialog && contactDialog.close());

async function copyValue(value, successText) {
  const status = contactDialog?.querySelector(".copy-status");
  if (!status) return;
  try {
    await navigator.clipboard.writeText(value);
    status.textContent = successText;
  } catch {
    status.textContent = `请手动复制：${value}`;
  }
}
contactDialog?.querySelector("[data-copy-email]")?.addEventListener("click", () => copyValue("1347573324@qq.com", "邮箱已复制。"));

document.querySelectorAll("[data-lightbox]").forEach((button) => {
  button.addEventListener("click", () => {
    const image = lightbox?.querySelector("img");
    if (!image) return;
    image.src = button.dataset.lightbox;
    image.alt = button.querySelector("img")?.alt || "项目截图";
    lightbox.showModal();
  });
});
lightbox?.querySelector("[data-lightbox-close]")?.addEventListener("click", () => lightbox.close());
lightbox?.addEventListener("click", (event) => event.target === lightbox && lightbox.close());

const navigationLinks = [...document.querySelectorAll(".nav-links a")];
const navigationSections = navigationLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);
const navigationObserver = new IntersectionObserver(
  (entries) => entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navigationLinks.forEach((link) => link.classList.toggle("is-active", link.getAttribute("href") === `#${entry.target.id}`));
  }),
  { rootMargin: "-30% 0px -60%" },
);
navigationSections.forEach((section) => navigationObserver.observe(section));

let ticking = false;
function updateProgress() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const ratio = scrollable > 0 ? window.scrollY / scrollable : 0;
  progress.style.transform = `scaleX(${Math.min(Math.max(ratio, 0), 1)})`;
  ticking = false;
}
window.addEventListener("scroll", () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(updateProgress);
}, { passive: true });
updateProgress();
