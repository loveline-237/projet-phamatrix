// Déclaration des champs en haut
const formBtn = document.getElementById('register-btn');
const prenom = document.getElementById('prenom');
const nom = document.getElementById('nom');
const email = document.getElementById('email');
const tel = document.getElementById('tel');
const localisation = document.getElementById('localisation');
const password = document.getElementById('password');
const confirmPassword = document.getElementById('confirm-password');

// Fonction pour afficher une erreur sous un champ
function setError(id, message) {
  document.getElementById(id).textContent = message;
}

// Fonction pour valider l'email (regex simple)
function validateEmail(email) {
  // Doit contenir un @ et un . après le @
  return /^\S+@\S+\.\S+$/.test(email);
}

// Fonction pour valider le mot de passe (regex simple)
function validatePassword(password) {
  // Au moins 8 caractères, une majuscule, une minuscule, un caractère spécial
  return /[A-Z]/.test(password) &&
         /[a-z]/.test(password) &&
         /[^A-Za-z0-9]/.test(password) &&
         password.length >= 8;
}

// Fonction pour réinitialiser toutes les erreurs
function resetErrors() {
  document.querySelectorAll('.error').forEach(el => el.textContent = '');
}

// Validation au clic sur le bouton
formBtn.addEventListener('click', function (e) {
  e.preventDefault();
  let valid = true;
  resetErrors();

  // Prénom
  if (!prenom.value.trim()) {
    setError('prenom-error', 'Le prénom est obligatoire.');
    valid = false;
  } else if (prenom.value.trim().length < 3) {
    setError('prenom-error', 'Le prénom doit avoir au moins 3 caractères.');
    valid = false;
  } else if (/\d/.test(prenom.value)) {
    setError('prenom-error', 'Le prénom ne doit pas contenir de chiffre.');
    valid = false;
  }

  // Nom
  if (!nom.value.trim()) {
    setError('nom-error', 'Le nom est obligatoire.');
    valid = false;
  } else if (nom.value.trim().length < 3) {
    setError('nom-error', 'Le nom doit avoir au moins 3 caractères.');
    valid = false;
  } else if (/\d/.test(nom.value)) {
    setError('nom-error', 'Le nom ne doit pas contenir de chiffre.');
    valid = false;
  }

  // Email
  if (!email.value.trim()) {
    setError('email-error', "L'email est obligatoire.");
    valid = false;
  } else if (!validateEmail(email.value.trim())) {
    setError('email-error', 'Email invalide.');
    valid = false;
  }

  // Téléphone
  if (!tel.value.trim()) {
    setError('tel-error', 'Le numéro de téléphone est obligatoire.');
    valid = false;
  } else if (!/^([62])[0-9]{8}$/.test(tel.value.trim())) {
    setError('tel-error', 'Numéro de téléphone invalide (ex: 6XXXXXXXX ou 2XXXXXXXX).');
    valid = false;
  }

  // Localisation
  if (!localisation.value.trim()) {
    setError('localisation-error', 'La localisation est obligatoire.');
    valid = false;
  }

  // Mot de passe
  if (!password.value) {
    setError('password-error', 'Le mot de passe est obligatoire.');
    valid = false;
  } else if (!validatePassword(password.value)) {
    setError('password-error', 'Le mot de passe doit contenir au moins 8 caractères, une majuscule, une minuscule et un caractère spécial.');
    valid = false;
  }

  // Confirmation mot de passe
  if (!confirmPassword.value) {
    setError('confirm-password-error', 'Veuillez confirmer le mot de passe.');
    valid = false;
  } else if (password.value !== confirmPassword.value) {
    setError('confirm-password-error', 'Les mots de passe ne correspondent pas.');
    valid = false;
  }

  if (valid) {
    alert('Inscription réussie !');
    // Ici, tu peux envoyer le formulaire ou rediriger
  }
}); 