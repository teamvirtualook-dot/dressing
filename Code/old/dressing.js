const gardeRobe = [
  // Hauts (Z-index : 2, pour être au-dessus du corps mais sous la veste)
  { id: 'tshirt-noir', name: 'T-shirt noir uni', category: 'Hauts', zIndex: 2, subCategory: 'T-shirts/Pulls', fileName: 'tshirt-noir.png' },
  { id: 'tshirt-blanc', name: 'T-shirt blanc uni', category: 'Hauts', zIndex: 2, subCategory: 'T-shirts/Pulls', fileName: 'tshirt-blanc.png' },
  { id: 'chemise-blanche', name: 'Chemise blanche', category: 'Hauts', zIndex: 2, subCategory: 'Chemises', fileName: 'chemise-blanche.png' },
  
  // Outerwear (Z-index : 3, pour se superposer aux Hauts)
  { id: 'chemise-rose', name: 'Chemise rose été (portée ouverte)', category: 'Outerwear', zIndex: 3, subCategory: 'Chemises', fileName: 'chemise-rose.png' }, // Ajusté pour superposition
  { id: 'veste-beige', name: 'Veste en jean beige', category: 'Outerwear', zIndex: 3, subCategory: 'Vestes', fileName: 'veste-beige.png' },
  
  // Bas (Z-index : 1, la couche la plus basse pour les vêtements)
  { id: 'jean-bleu', name: 'Jean regular bleu', category: 'Bas', zIndex: 1, subCategory: 'Pantalons', fileName: 'jean-bleu.png' },

  // Accessoires (Z-index : 4, la couche la plus haute pour les petits éléments)
  { id: 'baskets-blanches', name: 'Baskets blanches en cuir', category: 'Accessoires', zIndex: 4, subCategory: 'Chaussures', fileName: 'baskets-blanches.png' }, // Regroupé avec les accessoires
  { id: 'montre-marron', name: 'Montre noir bracelet marron', category: 'Accessoires', zIndex: 4, subCategory: 'Montre', fileName: 'montre-marron.png' }
];

// État actuel de l'avatar
const tenueActuelle = {
    Hauts: null,
    Outerwear: null,
    Bas: null,
    Accessoires: null
};