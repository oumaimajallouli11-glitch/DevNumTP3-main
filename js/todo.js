// Étape 6 : accueillir l'utilisateur
const bienvenue = document.querySelector('#bienvenue');
const formTache = document.querySelector('#form-tache');
const nouvelleTache = document.querySelector('#nouvelle-tache');
const message = document.querySelector('#message');
const chargement = document.querySelector('#chargement');
const liste = document.querySelector('#liste');
const compteur = document.querySelector('#compteur');
const boutonsFiltre = document.querySelectorAll('.filtre');
const boutonAjouter = formTache.querySelector('button[type="submit"]');

const urlParams = new URLSearchParams(window.location.search);
const username = urlParams.get('username');

let taches = [];
let filtreActuel = 'toutes';
let minuteurMessage;

// Étape 7 : charger les tâches depuis le fichier JSON
async function chargerTaches() {
    boutonAjouter.disabled = true;
    try {
        const reponse = await fetch('data/taches.json');
        if (!reponse.ok) {
            throw new Error('Erreur de chargement');
        }
        taches = await reponse.json();
        afficherTaches();
    } catch (erreur) {
        message.textContent = 'Impossible de charger les tâches.';
        message.classList.add('erreur');
    } finally {
        chargement.hidden = true;
        boutonAjouter.disabled = false;
    }
}

// Étapes 8 et 12 : afficher les tâches selon le filtre choisi
function afficherTaches() {
    liste.innerHTML = '';

    const tachesFiltrees = taches.filter(tache => {
        if (filtreActuel === 'afaire') return !tache.terminee;
        if (filtreActuel === 'terminees') return tache.terminee;
        return true;
    });

    tachesFiltrees.forEach(tache => {
        const li = document.createElement('li');
        const caseACocher = document.createElement('input');
        const span = document.createElement('span');

        caseACocher.type = 'checkbox';
        caseACocher.checked = tache.terminee;
        caseACocher.dataset.index = taches.indexOf(tache);
        span.textContent = tache.texte;

        if (tache.terminee) {
            li.classList.add('terminee');
        }
        li.appendChild(caseACocher);
        li.appendChild(span);
        liste.appendChild(li);
    });

    // Étape 11 : compter toutes les tâches terminées
    const nbTerminees = taches.reduce((total, t) => {
        return total + (t.terminee ? 1 : 0);
    }, 0);
    compteur.textContent = `${nbTerminees} tâche(s) terminée(s) sur ${taches.length}`;
}

// Étape 9 : ajouter une tâche sans doublon
formTache.addEventListener('submit', e => {
    e.preventDefault();
    if (boutonAjouter.disabled) return;
    const texte = nouvelleTache.value.trim();
    if (texte === '') return;

    clearTimeout(minuteurMessage);
    const existe = taches.find(t => t.texte.toUpperCase() === texte.toUpperCase());
    if (existe) {
        message.textContent = 'Cette tâche existe déjà.';
        message.classList.add('erreur');
        return;
    }

    taches.push({ texte: texte, terminee: false });
    nouvelleTache.value = '';
    afficherTaches();
    message.classList.remove('erreur');
    message.textContent = 'Tâche ajoutée ✔';
    minuteurMessage = setTimeout(() => {
        message.textContent = '';
    }, 2000);
});

// Étape 10 : cocher ou décocher par délégation d'événements
liste.addEventListener('change', e => {
    if (e.target.type === 'checkbox') {
        const index = Number(e.target.dataset.index);
        taches[index].terminee = e.target.checked;
        afficherTaches();
    }
});

// Étape 12 : changer le filtre actif
boutonsFiltre.forEach(bouton => {
    bouton.addEventListener('click', () => {
        filtreActuel = bouton.dataset.filtre;
        boutonsFiltre.forEach(b => b.classList.remove('actif'));
        bouton.classList.add('actif');
        afficherTaches();
    });
});

// Démarrer la page uniquement si un nom est présent
if (!username || username.trim() === '') {
    window.location.href = 'login.html';
} else {
    bienvenue.textContent = `Bienvenue, ${username} !`;
    chargerTaches();
}
