// Wonder With Palash — lightweight interactions and animated particle background
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");
menuToggle?.addEventListener("click", () => nav.classList.toggle("open"));
nav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => nav.classList.remove("open")));

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

document.getElementById("year").textContent = new Date().getFullYear();

// Service card enquiry links preselect the contact form.
document.querySelectorAll("[data-service]").forEach(link => {
  link.addEventListener("click", () => {
    const select = document.getElementById("service");
    if (select) select.value = link.dataset.service;
  });
});

// Enquiry opens the visitor's email app with the form details.
document.getElementById("contactForm")?.addEventListener("submit", event => {
  event.preventDefault();
  const name = document.getElementById("name").value.trim();
  const service = document.getElementById("service").value || "Custom Project";
  const message = document.getElementById("message").value.trim();
  const subject = encodeURIComponent(`Project Enquiry — ${service}`);
  const body = encodeURIComponent(`Hello Wonder With Palash,\n\nName: ${name}\nService: ${service}\nProject details: ${message}\n\nPlease contact me about this project.`);
  window.location.href = `mailto:wonderwithpalash@gmail.com?subject=${subject}&body=${body}`;
});

// Pointer-following glow (desktop only).
const glow = document.getElementById("cursorGlow");
window.addEventListener("pointermove", e => {
  if (window.matchMedia("(pointer:fine)").matches && glow) {
    glow.style.left = e.clientX + "px";
    glow.style.top = e.clientY + "px";
  }
});

// Canvas gold particle field. Automatically reduces on small screens.
(() => {
  const canvas = document.getElementById("particles");
  const ctx = canvas?.getContext("2d");
  if (!canvas || !ctx) return;
  let width, height, particles = [];
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function resize() {
    width = canvas.width = window.innerWidth * Math.min(window.devicePixelRatio || 1, 1.5);
    height = canvas.height = window.innerHeight * Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.style.width = window.innerWidth + "px";
    canvas.style.height = window.innerHeight + "px";
    const count = window.innerWidth < 620 ? 28 : 65;
    particles = Array.from({length: count}, () => ({
      x: Math.random() * width, y: Math.random() * height,
      r: Math.random() * 1.6 + .35, vx: (Math.random() - .5) * .18,
      vy: (Math.random() - .5) * .18, alpha: Math.random() * .45 + .12
    }));
  }
  function draw() {
    ctx.clearRect(0, 0, width, height);
    particles.forEach(p => {
      if (!reduced) { p.x += p.vx; p.y += p.vy; }
      if (p.x < 0) p.x = width; if (p.x > width) p.x = 0;
      if (p.y < 0) p.y = height; if (p.y > height) p.y = 0;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(219,178,102,${p.alpha})`; ctx.fill();
    });
    if (!reduced) requestAnimationFrame(draw);
  }
  resize(); draw();
  window.addEventListener("resize", resize);
})();