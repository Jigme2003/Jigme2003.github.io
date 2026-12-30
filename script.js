const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  toggle.setAttribute("aria-expanded", "false");
}));
document.getElementById("year").textContent = new Date().getFullYear();

const roles = ["Machine Learning", "Data Analytics", "Automation", "Web Design"];
let roleIndex = 0;
const roleElement = document.getElementById("rotating-role");
setInterval(() => {
  roleIndex = (roleIndex + 1) % roles.length;
  roleElement.style.opacity = "0";
  setTimeout(() => {
    roleElement.textContent = roles[roleIndex];
    roleElement.style.opacity = "1";
  }, 180);
}, 2300);
roleElement.style.transition = "opacity .18s ease";
