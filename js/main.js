const navToggle = document.querySelector(".nav__toggle");
const menu = document.querySelector(".menu");
const menuClose = document.querySelector(".menu__close");
const menuLinks = document.querySelectorAll(".menu a");
const year = document.getElementById("year");

year.textContent = new Date().getFullYear();

// Mobile menu open/close
function openMenu(){
  menu.classList.add("menu--open");
  menu.setAttribute("aria-hidden", "false");
  navToggle.setAttribute("aria-expanded", "true");
}
function closeMenu(){
  menu.classList.remove("menu--open");
  menu.setAttribute("aria-hidden", "true");
  navToggle.setAttribute("aria-expanded", "false");
}

navToggle?.addEventListener("click", () => {
  const expanded = navToggle.getAttribute("aria-expanded") === "true";
  expanded ? closeMenu() : openMenu();
});
menuClose?.addEventListener("click", closeMenu);
menu?.addEventListener("click", (e) => {
  if(e.target === menu) closeMenu();
});
menuLinks.forEach(a => a.addEventListener("click", closeMenu));

// Contact form -> opens email (mailto) with prefilled content
const form = document.getElementById("contactForm");
form?.addEventListener("submit", (e) => {
  e.preventDefault();
  const data = new FormData(form);
  const name = data.get("name");
  const email = data.get("email");
  const message = data.get("message");

  const subject = encodeURIComponent(`Contato pelo Portfólio — ${name}`);
  const body = encodeURIComponent(
`Nome: ${name}
Email: ${email}

Mensagem:
${message}
`
  );

  // Troque pelo seu email real no index.html também
  window.location.href = `mailto:seuemail@exemplo.com?subject=${subject}&body=${body}`;
});
