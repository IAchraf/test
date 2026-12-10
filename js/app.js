// 1. Menu mobile
const burger = document.querySelector("#burger");
const menu = document.querySelector("#menu");

burger.addEventListener("click", () => {
  const ouvert = menu.classList.toggle("ouvert");
  burger.classList.toggle("ouvert", ouvert);
  burger.setAttribute("aria-expanded", ouvert);
});

// Fermer le menu après un clic sur un lien
document.querySelectorAll("#menu a").forEach((lien) => {
  lien.addEventListener("click", () => {
    menu.classList.remove("ouvert");
    burger.classList.remove("ouvert");
    burger.setAttribute("aria-expanded", false);
  });
});

// 2. Filtre des projets
const boutons = document.querySelectorAll(".filtre");
const cartes = document.querySelectorAll(".carte");

boutons.forEach((bouton) => {
  bouton.addEventListener("click", () => {
    boutons.forEach((b) => b.classList.remove("actif"));
    bouton.classList.add("actif");
    const choix = bouton.dataset.filtre;
    cartes.forEach((carte) => {
      const visible = choix === "tous" || carte.dataset.cat === choix;
      carte.classList.toggle("cache", !visible);
    });
  });
});

// 3. Formulaire de contact
const formulaire = document.querySelector("#formulaire");
const succes = document.querySelector("#succes");

function verifier(id, condition, message) {
  const champ = document.querySelector("#" + id);
  const erreur = document.querySelector("#err-" + id);
  const ok = condition(champ.value.trim());
  erreur.textContent = ok ? "" : message;
  champ.classList.toggle("invalide", !ok);
  return ok;
}

formulaire.addEventListener("submit", (e) => {
  e.preventDefault();
  succes.textContent = "";
  const okNom = verifier("nom", (v) => v.length >= 2, "Indiquez votre nom (2 caractères au moins).");
  const okEmail = verifier("email", (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), "Adresse e-mail invalide.");
  const okMsg = verifier("message", (v) => v.length >= 10, "Le message doit faire 10 caractères au moins.");
  if (okNom && okEmail && okMsg) {
    succes.textContent = "Merci, votre message est prêt à être envoyé.";
    formulaire.reset();
  }
});

// 4. Année du pied de page
document.querySelector("#annee").textContent = new Date().getFullYear();
