// Je sélectionne le formulaire dans la page index.html
const monFormulaire = document.querySelector("form");

// Ici, on écoute le clic sur le bouton "Envoyer" ( c'est-a-dire, la soumission du formulaire)
monFormulaire.addEventListener("submit", function (événement) {
  //Ici, on bloque le rechargement automatique de la page
  événement.preventDefault();

  //Ici, je récupère les cases de saisie du formulaire de la page index.html
  const champNom = document.getElementById("nom");
  const champEmail = document.getElementById("email");
  const champMessage = document.getElementById("message");

  //Extraction du texte écrit par l'utilisateur dans chaque champ
  const texteNom = champNom.value;
  const texteEmail = champEmail.value;
  const texteMessage = champMessage.value;

  // PREMIERE CONTRAINTE : Vérification si un champ est vide
  if (texteNom === "" || texteEmail === "" || texteMessage === "") {
    alert("Erreur : Vous devez remplir tous les champs !");
    return; // Arrête le code ici si une case est vide
  }

  // DEUXIEME CONTRAINTE : Vérification du format de l'email
  // On utilise checkValidity(), une fonction magique de JavaScript
  // qui vérifie automatiquement si l'email est correct grâce au type="email" du formulaire de index.html
  if (champEmail.checkValidity() === false) {
    alert("Erreur : L'adresse email n'est pas correcte (ex: nom@domaine.com).");
    return; // Arrête le code ici si l'email est invalide
  }

  // ENVOI DU MAIL
  // Ici, je definis l'adresse email qui doit recevoir le message envoyé par l'utilisateur a travers le formulaire:
  const monEmailEnreprise = "esso.tchingue@gmail.com";

  //Ici, on prépare les textes pour l'e-mail
  const sujet = "Nouveau message de " + texteNom; //+texteNom affiche le Nom que l'utilisateur a saisi
  const corpsDuMail =
    "Nom : " +
    texteNom +
    "\nEmail : " +
    texteEmail +
    "\n\nMessage :\n" +
    texteMessage;

  // Ici, cette ligne ouvre le logiciel de messagerie (Outlook, Gmail...) avec tout le texte pré-rempli pour l'envoi.
  window.location.href =
    "mailto:" +
    monEmailEnreprise +
    "?subject=" +
    sujet +
    "&body=" +
    corpsDuMail;
});