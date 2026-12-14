// Étape 1 : sélectionner les éléments et préparer la validation
const formulaire = document.querySelector('#formulaire');
const usernameInput = document.querySelector('#username');
const passwordInput = document.querySelector('#password');
const erreurPassword = document.querySelector('#erreur-password');
const bouton = document.querySelector('#bouton');
const message = document.querySelector('#message');

const MOT_DE_PASSE = 'javascript2026';
const longueurValide = password => password.length >= 8;

// Étape 2 : valider le mot de passe pendant la saisie
passwordInput.addEventListener('input', () => {
    erreurPassword.textContent = longueurValide(passwordInput.value)
        ? '' : 'Le mot de passe doit contenir au moins 8 caractères.';
});

// Étape 3 : vérifier les champs
function verifierSaisie(username, password) {
    if (username.trim() === '' || password.trim() === '') {
        throw new Error('Veuillez remplir tous les champs.');
    }
    if (!longueurValide(password)) {
        throw new Error('Le mot de passe doit contenir au moins 8 caractères.');
    }
}

// Étape 4 : simuler un serveur avec une Promise
function verifierConnexion(username, password) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (password === MOT_DE_PASSE) {
                resolve(username);
            } else {
                reject(new Error("Nom d'utilisateur ou mot de passe incorrect."));
            }
        }, 1500);
    });
}

// Étape 5 : gérer la connexion avec async / await
formulaire.addEventListener('submit', async e => {
    e.preventDefault();
    if (bouton.disabled) return;

    const username = usernameInput.value.trim();
    const password = passwordInput.value;
    message.textContent = '';

    try {
        verifierSaisie(username, password);
        bouton.disabled = true;
        bouton.textContent = 'Connexion…';
        await verifierConnexion(username, password);
        window.location.href = `todo.html?username=${encodeURIComponent(username)}`;
    } catch (erreur) {
        message.textContent = erreur.message;
    } finally {
        bouton.disabled = false;
        bouton.textContent = 'Se connecter';
    }
});
