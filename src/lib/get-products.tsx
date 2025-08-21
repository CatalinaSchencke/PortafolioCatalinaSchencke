import type { ProductItem } from "../types/ProductType";

const mockProducts: ProductItem[] = [
  {
    id: 1,
    title: "Product 1",
    subtitle: "Subtitle 1",
    description: "Description 1",
    imagen: "https://i.pinimg.com/736x/c3/44/c9/c344c9b9fabe6446b1ea37b01126a0f7.jpg",
    contactLink: "https://example.com/contact/1"
  },
  {
    id: 2,
    title: "Product 2",
    subtitle: "Subtitle 2",
    description: "Description 2",
    imagen: "https://images.unsplash.com/photo-1507146426996-ef05306b995a?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cGVycml0b3xlbnwwfHwwfHx8MA%3D%3D",
    contactLink: "https://example.com/contact/2"
  },
  {
    id: 3,
    title: "Product 3",
    subtitle: "Subtitle 3",
    description: "Description 3",
    imagen: "https://images.unsplash.com/photo-1507146426996-ef05306b995a?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cGVycml0b3xlbnwwfHwwfHx8MA%3D%3D",
    contactLink: "https://example.com/contact/3"
  }
];

// Simulates a function that fetches products
export async function getProducts(): Promise<ProductItem[]> {
  // Simulate a network delay
  return new Promise(resolve => {
    setTimeout(() => resolve(mockProducts), 500);
  });
}