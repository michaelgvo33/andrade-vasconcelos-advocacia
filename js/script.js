// Interações da landing page demonstrativa
const menuToggle = document.querySelector("#menuToggle");
const mainNav = document.querySelector("#mainNav");

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
});

mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menu");
  });
});

document.querySelector("#year").textContent = new Date().getFullYear();

const contactForm = document.querySelector("#contactForm");
const feedback = document.querySelector("#formFeedback");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  feedback.classList.remove("error");

  if (!contactForm.checkValidity()) {
    contactForm.reportValidity();
    feedback.textContent = "Confira os campos destacados antes de continuar.";
    feedback.classList.add("error");
    return;
  }

  const name = document.querySelector("#name").value.trim();
  feedback.textContent = `Obrigado, ${name}! Esta é uma demonstração: nenhuma mensagem foi enviada.`;
  contactForm.reset();
});
