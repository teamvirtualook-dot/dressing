// dressing_script.js (suite)

/**
 * Fonction pour mettre un vêtement sur l'avatar.
 * @param {object} article - L'objet vêtement de la gardeRobe.
 */
function habillerAvatar(article) {
    const container = document.getElementById('avatar-container');
    const targetLayer = categoryMapping[article.category] || article.category;
    
    // 1. Suppression de l'ancien vêtement de la MÊME catégorie
    if (tenueActuelle[targetLayer]) {
        const oldElementId = tenueActuelle[targetLayer].id + '-img';
        const oldElement = document.getElementById(oldElementId);
        if (oldElement) {
            container.removeChild(oldElement);
        }
    }

    // 2. Création du nouvel élément image
    const newElement = document.createElement('img');
    newElement.id = article.id + '-img';
    // ATTENTION: Assurez-vous que le chemin 'images/' est correct
    newElement.src = 'images/' + article.fileName; 
    newElement.alt = article.name;
    newElement.className = 'clothing-layer';
    
    // 3. Application du Z-Index
    newElement.style.zIndex = article.zIndex;

    // 4. Insertion dans le conteneur et mise à jour de l'état
    container.appendChild(newElement);
    tenueActuelle[targetLayer] = article;
}


/**
 * Génère la grille des articles pour la catégorie sélectionnée.
 * @param {string} category - La catégorie à afficher (ex: 'Hauts').
 */
function generateItemGrid(category) {
    const gridContainer = document.querySelector('.item-grid');
    gridContainer.innerHTML = ''; // Vide la grille actuelle
    
    const filteredItems = gardeRobe.filter(item => item.category === category);
    
    if (filteredItems.length === 0) {
        gridContainer.innerHTML = '<div class="item-placeholder" style="grid-column: 1 / span 2;">Pas d\'articles dans cette catégorie.</div>';
        return;
    }

    filteredItems.forEach(article => {
        const itemCard = document.createElement('div');
        itemCard.className = 'item-card';
        // ATTENTION: Simulez l'affichage du vêtement dans la carte (soit une vignette, soit le nom)
        itemCard.textContent = article.name; 
        
        // Logique de clic : habiller l'avatar
        itemCard.addEventListener('click', () => {
            habillerAvatar(article);
            // Mettre en évidence l'article sélectionné
            document.querySelectorAll('.item-card').forEach(card => card.classList.remove('selected'));
            itemCard.classList.add('selected');
        });

        gridContainer.appendChild(itemCard);
    });
}

/**
 * Configure la navigation pour générer la grille appropriée au clic.
 */
function setupCategoryNavigation() {
    const categoryLinks = document.querySelectorAll('.category-item');
    categoryLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Mise à jour de l'état actif
            categoryLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            
            // Lancement de l'affichage
            const categoryText = link.textContent;
            generateItemGrid(categoryText);
        });
    });
}

/**
 * Fonction pour tout enlever
 */
function clearOutfit() {
    const container = document.getElementById('avatar-container');
    // Supprimer tous les calques de vêtements
    Object.values(tenueActuelle).forEach(article => {
        if (article) {
            const element = document.getElementById(article.id + '-img');
            if (element) {
                container.removeChild(element);
            }
        }
    });
    // Réinitialiser l'état
    Object.keys(tenueActuelle).forEach(key => tenueActuelle[key] = null);
    document.querySelectorAll('.item-card').forEach(card => card.classList.remove('selected'));
}


// --- Initialisation ---
document.addEventListener('DOMContentLoaded', () => {
    setupCategoryNavigation();
    
    // Ceci génère la grille des articles 'Hauts'
    generateItemGrid('Hauts');
    
    // Lier le bouton "Tout enlever"
    document.getElementById('clear-outfit-btn').addEventListener('click', clearOutfit);
});