// Structure de données simple pour simuler la garde-robe

const gardeRobe = [
    // HAUTS (Z-INDEX: 2)
    // CORRIGÉ : Seul le nom du fichier est conservé, 'images/' sera ajouté par la fonction.
    { id: 'tshirt-blanc', name: 'Tee-shirt Blanc', category: 'Hauts', zIndex: 2, fileName: "blanc.png", color: 'Blanc' },
    // CORRIGÉ : Vous aviez 'jean.png', assurez-vous que c'est le bon nom.
    { id: 'chemise-bleue', name: 'Chemise à Rayures', category: 'Hauts', zIndex: 2, fileName: 'chemise-rayures.png', color: 'Bleu' },
    { id: 'pull-hiver', name: 'Pull en Laine', category: 'Hauts', zIndex: 2, fileName: 'pull-laine.png', color: 'Gris' },

    // BAS (Z-INDEX: 1)
    { id: 'jean-slim', name: 'Jean Slim Bleu', category: 'Bas', zIndex: 1, fileName: 'jean.png', color: 'Bleu' },
    { id: 'pantalon-noir', name: 'Pantalon Habillé', category: 'Bas', zIndex: 1, fileName: 'pantalon-noir.png', color: 'Noir' },

    // OUTERWEAR (Z-INDEX: 3)
    { id: 'manteau-laine', name: 'Manteau d\'Hiver', category: 'Outerwear', zIndex: 3, fileName: 'manteau-laine.png', color: 'Marron' },

    // CHAUSSURES (Z-INDEX: 3)
    { id: 'baskets-blanches', name: 'Baskets Urbaines', category: 'Chaussures', zIndex: 3, fileName: 'baskets-blanches.png', color: 'Blanc' },
    { id: 'bottines-cuir', name: 'Bottines en Cuir', category: 'Chaussures', zIndex: 3, fileName: 'bottines-cuir.png', color: 'Noir' },
];

// État de la tenue actuelle (pour savoir quoi retirer)
const tenueActuelle = {
    Hauts: null,
    Bas: null,
    Outerwear: null,
    Chaussures: null,
    Accessoires: null
};

// Mappage des catégories pour savoir quel calque retirer
const categoryMapping = {
    'Hauts': 'Hauts',
    'Bas': 'Bas',
    'Robes': 'Robes', // Si vous ajoutez des robes, elles pourraient occuper les calques Hauts ET Bas
    'Chaussures': 'Chaussures',
    'Acc.': 'Accessoires',
    'Outerwear': 'Outerwear'
};