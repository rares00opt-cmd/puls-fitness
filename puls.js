const galerie = document.querySelector("#galeriePuls");
new bootstrap.Carousel(galerie, { interval: false });
galerie.addEventListener("slide.bs.carousel", (event) => {
  document.querySelector("#numar").textContent = String(event.to + 1).padStart(2, "0");
});

const filtre = document.querySelectorAll(".filters button");
filtre.forEach((filtru) =>
  filtru.addEventListener("click", () => {
    filtre.forEach((buton) => buton.setAttribute("aria-pressed", buton === filtru));
    document.querySelectorAll("[data-tip]").forEach((card) => {
      card.hidden = filtru.textContent !== "Toate" && filtru.textContent !== card.dataset.tip;
    });
  }),
);

const meniu = document.querySelector("#meniuPuls");
meniu.addEventListener("click", (event) => {
  const link = event.target.closest("a");
  if (!link || !meniu.classList.contains("show")) return;
  event.preventDefault();
  meniu.addEventListener(
    "hidden.bs.collapse",
    () => {
      location.hash = link.hash;
      document.querySelector(link.hash).scrollIntoView();
    },
    { once: true },
  );
  bootstrap.Collapse.getOrCreateInstance(meniu).hide();
});
const linkuri = document.querySelectorAll(".nav-link");
function sectiuneActiva() {
  let curent;
  linkuri.forEach((link) => {
    if (document.querySelector(link.hash).getBoundingClientRect().top <= 110) curent = link;
  });
  linkuri.forEach((link) => link.classList.toggle("active", link === curent));
}
window.addEventListener("scroll", sectiuneActiva, { passive: true });
sectiuneActiva();
