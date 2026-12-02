const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.textContent = open ? "×" : "☰";
  });
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.textContent = "☰";
  }));
}

// Show a clear placeholder until you upload your own image using the exact filename.
document.querySelectorAll("[data-photo]").forEach(image => {
  image.addEventListener("load", () => {
    const fallback = image.nextElementSibling;
    if (fallback) fallback.style.display = "none";
  });
  image.addEventListener("error", () => {
    image.style.display = "none";
  });
  if (image.complete && image.naturalWidth > 0) {
    const fallback = image.nextElementSibling;
    if (fallback) fallback.style.display = "none";
  } else if (image.complete) {
    image.style.display = "none";
  }
});

const form = document.getElementById("contact-form");
if (form) {
  form.addEventListener("submit", event => {
    event.preventDefault();
    const data = new FormData(form);
    const name = data.get("name");
    const email = data.get("email");
    const message = data.get("message");
    const subject = encodeURIComponent("Bericht via Joris Personal Hockey Trainer");
    const body = encodeURIComponent(`Naam: ${name}\nE-mailadres: ${email}\n\nBericht:\n${message}`);
    document.getElementById("form-status").textContent = "Je e-mailprogramma wordt geopend. Verstuur de e-mail daar nog zelf.";
    window.location.href = `mailto:Jorisvankrimpen@gmail.com?subject=${subject}&body=${body}`;
  });
}
