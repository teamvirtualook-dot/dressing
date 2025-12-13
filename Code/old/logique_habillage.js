// Fonction principale pour habiller l'avatar
function habillerAvatar(article) {
    const container = document.getElementById('avatar-container');
    const category = article.category;
    
    // 1. SUPPRIMER l'ancien vêtement de cette catégorie (si existant)
    if (tenueActuelle[category]) {
        const oldElement = document.getElementById(tenueActuelle[category].id + '-img');
        if (oldElement) {
            container.removeChild(oldElement);
        }
    }
    
    // 2. CRÉER le nouvel élément image
    const newElement = document.createElement('img');
    newElement.id = article.id + '-img'; // ID unique pour le retrouver
    newElement.src = 'images/' + article.fileName; 
    newElement.alt = article.name;
    newElement.className = 'clothing-layer';
    
    // 3. APPLIQUER le z-index pour la superposition (le secret de la 2D)
    newElement.style.zIndex = article.zIndex;

    // 4. INSERER dans le conteneur
    container.appendChild(newElement);

    // 5. METTRE À JOUR l'état de la tenue
    tenueActuelle[category] = article;
}


// Fonction pour générer l'interface de sélection
function generateControls() {
    const controls = document.getElementById('wardrobe-controls');
    
    // Groupement des articles par Catégorie
    const categories = gardeRobe.reduce((acc, article) => {
        if (!acc[article.category]) {
            acc[article.category] = [];
        }
        acc[article.category].push(article);
        return acc;
    }, {});

    // Création des boutons dans l'interface
    for (const category in categories) {
        const categoryHeader = document.createElement('h3');
        categoryHeader.textContent = category;
        controls.appendChild(categoryHeader);

        categories[category].forEach(article => {
            const button = document.createElement('button');
            button.textContent = article.name;
            button.onclick = () => habillerAvatar(article);
            controls.appendChild(button);
        });
    }
}

// Initialisation au chargement de la page
document.addEventListener('DOMContentLoaded', () => {
    generateControls();
    
    // Optionnel: Habiller l'avatar avec une tenue par défaut au démarrage
    habillerAvatar(gardeRobe.find(a => a.id === 'tshirt-noir')); 
    habillerAvatar(gardeRobe.find(a => a.id === 'jean-bleu')); 
});