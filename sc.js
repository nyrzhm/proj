//menu
const burger = document.getElementById("burger");
const menu = document.getElementById("menu");

burger.addEventListener("click", function () {
  menu.classList.toggle("ouvert");
});

menu.querySelectorAll("a").forEach(function (lien) {
  lien.addEventListener("click", function () {
    menu.classList.remove("ouvert");
  });
});

const boutons = document.querySelectorAll(".filtre");
const cartes = document.querySelectorAll(".carte");

boutons.forEach(function (bouton) {
  bouton.addEventListener("click", function () {
    const choix = bouton.dataset.filtre;
    boutons.forEach(function (b) {
      b.classList.remove("actif");
    });
    bouton.classList.add("actif");
    cartes.forEach(function (carte) {
      if (choix === "tous" || carte.dataset.type === choix) {
        carte.classList.remove("cache");
      } else {
        carte.classList.add("cache");
      }
    });
  });
});

const formulaire = document.getElementById("formulaire");
const message = document.getElementById("message");

formulaire.addEventListener("submit",function(e) {
    e.preventDefault();

    const nom = document.getElementById("nom");
    const email = document.getElementById("email");
    const destination = document.getElementById("destination");
    const personnes = document.getElementById("personnes");

    nom.classList.remove=("erreur");
    email.classList.remove=("erreur");
    message.classList=();

     if (nom.value.trim() === "") {
    nom.classList.add("erreur");
    afficherMessage("Veuillez écrire votre nom.", false);
    return;
  }

  if (!email.value.includes("@") || !email.value.includes(".")) {
    email.classList.add("erreur");
    afficherMessage("Veuillez écrire un email valide.", false);
    return;
  }

  if (destination.value === "") {
    afficherMessage("Veuillez choisir une destination.", false);
    return;
  }
afficherMessage(
    "Merci " + nom.value.trim() + " ! Votre demande pour " +
    destination.value + " (" + personnes.value + " personne(s)) est bien envoyée.",
    true
  );
  formulaire.reset();
});

function afficherMessage(texte,succes){
    message.textContent= texte;
    message.classList= succes? "ok":"ko";
}


