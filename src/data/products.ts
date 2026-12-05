/* =========================================================
   PRODUCT DATA  ← edit your drinks here
   To add a drink, copy one block and change the values.
   - id:    a unique name with no spaces (used by the cart)
   - color: used for the little dot in the cart
   - image: the capsule photo in public/assets
   - icon:  the benefit icon in the top-left corner of the card
   ========================================================= */

export type Product = {
  id: string;
  name: string;
  benefit: string;
  price: number;
  rating: number;
  color: string;
  image: string;
  icon: string;
};

export const products: Product[] = [
  { id: "beetroot-latte", name: "Beetroot Latte", benefit: "Collagen",        price: 2.99, rating: 4.8, color: "#f3a9b6", image: "capsulepink.jpg",   icon: "collagen.svg" },
  { id: "matcha-mint",    name: "Matcha Mint",    benefit: "L-Theanine",      price: 3.49, rating: 4.7, color: "#a9d6ad", image: "capsulegreen.jpg",  icon: "ltheanine.svg" },
  { id: "salted-caramel", name: "Salted Caramel", benefit: "Biotin Complex",  price: 2.99, rating: 4.9, color: "#eab27a", image: "capsuleorange.jpg", icon: "bioten.svg" },
  { id: "blue-velvet",    name: "Blue Velvet",    benefit: "Antioxidants",    price: 3.49, rating: 4.2, color: "#8fbbe3", image: "capsuleblue.jpg",   icon: "antioxidant.svg" },
  { id: "golden-glow",    name: "Golden Glow",    benefit: "Pearl Powder",    price: 3.19, rating: 4.6, color: "#f0d36b", image: "capsuleyellow.jpg", icon: "pearlpowder.svg" },
  { id: "coconut-mocha",  name: "Coconut Mocha",  benefit: "Hydration Surge", price: 2.79, rating: 4.5, color: "#b98c74", image: "capsulebrown.jpg",  icon: "hydrationsurge.svg" },
];

export function findProduct(productId: string): Product | undefined {
  return products.find((product) => product.id === productId);
}
