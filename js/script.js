/* ============ 年份 ============ */
document.getElementById("year").textContent = new Date().getFullYear();

/* ============ 深色模式 ============ */
const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("theme");

if (savedTheme) {
  document.documentElement.setAttribute("data-theme", savedTheme);
} else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
  document.documentElement.setAttribute("data-theme", "dark");
}

themeToggle.addEventListener("click", () => {
  const html = document.documentElement;
  const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
  html.setAttribute("data-theme", next);
  localStorage.setItem("theme", next);
});

/* ============ 移动端菜单 ============ */
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  menuToggle.classList.toggle("open");
  navLinks.classList.toggle("open");
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.classList.remove("open");
    navLinks.classList.remove("open");
  });
});

/* ============ 导航栏滚动效果与高亮 ============ */
const navbar = document.getElementById("navbar");
const sections = document.querySelectorAll("section[id]");

function setActiveLink() {
  const scrollY = window.scrollY;
  let current = "home";

  sections.forEach((section) => {
    const top = section.offsetTop - 120;
    if (scrollY >= top) {
      current = section.id;
    }
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === "#" + current);
  });
}

window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 10);
  setActiveLink();
});

/* ============ 打字效果 ============ */
const roles = ["前端开发者", "设计师", "终身学习者", "问题解决者"];
const typedEl = document.getElementById("typed");
let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeLoop() {
  const current = roles[roleIndex];
  charIndex += deleting ? -1 : 1;
  typedEl.textContent = current.slice(0, charIndex);

  let delay = deleting ? 45 : 110;
  if (!deleting && charIndex === current.length) {
    delay = 1800;
    deleting = true;
  } else if (deleting && charIndex === 0) {
    deleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    delay = 400;
  }

  setTimeout(typeLoop, delay);
}

typeLoop();

/* ============ 滚动显现动画 ============ */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

/* ============ 技能条动画 ============ */
const skillObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.width = entry.target.dataset.level;
        skillObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.4 }
);

document.querySelectorAll(".skill-bar-fill").forEach((el) => skillObserver.observe(el));

/* ============ 联系表单（示例） ============ */
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  // 示例行为：把留言内容拼到邮件里，方便你后续接真实服务
  const subject = encodeURIComponent("来自个人主页的留言 - " + name);
  const body = encodeURIComponent("称呼：" + name + "\n邮箱：" + email + "\n留言：" + message);
  window.location.href = "mailto:your@email.com?subject=" + subject + "&body=" + body;

  contactForm.classList.add("form-success");
  const tip = contactForm.querySelector(".form-tip");
  tip.textContent = "已为你打开邮件应用，把 your@email.com 换成你自己的邮箱就能收到留言啦！";
  contactForm.reset();
});
