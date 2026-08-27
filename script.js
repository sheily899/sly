const capabilityLinks = document.querySelectorAll("[data-target]");
const progress = document.querySelector(".scroll-progress span");
const chatDemo = document.querySelector("[data-chat-demo]");
const heroVisual = document.querySelector("[data-hero-visual]");
const contactDialog = document.querySelector("#contact-dialog");
const revealItems = document.querySelectorAll(
  ".capability-intro, .ability-path a, .delivery-scene, .background-lines p, .case-header, .case-brief, .jd-loop, .story-row, .closing-point"
);

document.body.classList.add("motion-ready");
revealItems.forEach((item, index) => {
  item.classList.add("reveal");
  item.style.setProperty("--reveal-delay", `${Math.min(index % 4, 3) * 80}ms`);
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    });
  },
  { threshold: 0.14, rootMargin: "0px 0px -6%" }
);

revealItems.forEach((item) => revealObserver.observe(item));

function playChat() {
  if (!chatDemo) return;
  chatDemo.classList.remove("chat-live");
  void chatDemo.offsetWidth;
  chatDemo.classList.add("chat-live");
}

if (chatDemo) {
  const chatObserver = new IntersectionObserver(
    ([entry], observer) => {
      if (!entry.isIntersecting) return;
      playChat();
      observer.disconnect();
    },
    { threshold: 0.35 }
  );
  chatObserver.observe(chatDemo);
  chatDemo.querySelector(".chat-replay")?.addEventListener("click", playChat);
}

document.querySelectorAll("[data-expandable]").forEach((frame) => {
  const button = frame.querySelector(".image-toggle");
  button?.addEventListener("click", () => {
    const expanded = frame.classList.toggle("is-expanded");
    button.setAttribute("aria-expanded", String(expanded));
    button.textContent = expanded ? "收起全图" : "查看全图";
  });
});

document.querySelectorAll("[data-contact-open]").forEach((trigger) => {
  trigger.addEventListener("click", (event) => {
    event.preventDefault();
    contactDialog?.showModal();
  });
});

contactDialog?.querySelector("[data-contact-close]")?.addEventListener("click", () => contactDialog.close());
contactDialog?.addEventListener("click", (event) => {
  if (event.target === contactDialog) contactDialog.close();
});

contactDialog?.querySelector("[data-copy-email]")?.addEventListener("click", async () => {
  const email = "1347573324@qq.com";
  const status = contactDialog.querySelector(".copy-status");
  try {
    await navigator.clipboard.writeText(email);
    status.textContent = "邮箱已复制，可以直接粘贴到任意邮件应用。";
  } catch {
    status.textContent = `请手动复制：${email}`;
  }
});

contactDialog?.querySelector("[data-copy-phone]")?.addEventListener("click", async () => {
  const phone = "17369963722";
  const status = contactDialog.querySelector(".copy-status");
  try {
    await navigator.clipboard.writeText(phone);
    status.textContent = "手机号码已复制。";
  } catch {
    status.textContent = `请手动复制：${phone}`;
  }
});

if (heroVisual && window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches) {
  heroVisual.addEventListener("pointermove", (event) => {
    const bounds = heroVisual.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    heroVisual.style.setProperty("--pointer-x", `${x * 10}px`);
    heroVisual.style.setProperty("--pointer-y", `${y * 8}px`);
    heroVisual.style.setProperty("--pointer-rotate", `${x * 1.2}deg`);
  });
  heroVisual.addEventListener("pointerleave", () => {
    heroVisual.style.setProperty("--pointer-x", "0px");
    heroVisual.style.setProperty("--pointer-y", "0px");
    heroVisual.style.setProperty("--pointer-rotate", "0deg");
  });
}

let progressTicking = false;
function updateProgress() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const ratio = scrollable > 0 ? window.scrollY / scrollable : 0;
  progress.style.transform = `scaleX(${Math.min(Math.max(ratio, 0), 1)})`;
  progressTicking = false;
}

window.addEventListener(
  "scroll",
  () => {
    if (progressTicking) return;
    progressTicking = true;
    window.requestAnimationFrame(updateProgress);
  },
  { passive: true }
);
updateProgress();

capabilityLinks.forEach((link) => {
  link.addEventListener("click", () => {
    const target = document.getElementById(link.dataset.target);
    if (!target) return;

    window.setTimeout(() => {
      document.querySelectorAll(".is-targeted").forEach((item) => item.classList.remove("is-targeted"));
      target.classList.add("is-targeted");
      target.focus({ preventScroll: true });
      window.setTimeout(() => target.classList.remove("is-targeted"), 1800);
    }, 450);
  });
});
