import type { PortafolioItem } from "../types/PortfolioType";

export const mockPortafolio: PortafolioItem[] = [
  {
    id: 1,
    title: "Proyecto Uno",
    description: "Descripción del proyecto uno.",
    imagen: "https://i.pinimg.com/736x/c3/44/c9/c344c9b9fabe6446b1ea37b01126a0f7.jpg",
    links: {
      spotify: "https://spotify.com/proyecto1",
      deezer: "https://deezer.com/proyecto1",
      youtube: "https://youtube.com/proyecto1",
      instagram: "https://instagram.com/proyecto1",
      facebook: "https://facebook.com/proyecto1",
      otro: "https://otro.com/proyecto1"
    }
  },
  {
    id: 2,
    title: "Proyecto Dos",
    description: "Descripción del proyecto dos.",
    imagen: "https://images.unsplash.com/photo-1507146426996-ef05306b995a?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cGVycml0b3xlbnwwfHwwfHx8MA%3D%3D",
    links: {
      spotify: "https://spotify.com/proyecto2",
    }
  },
  {
    id: 3,
    title: "Proyecto Tres",
    description: "Descripción del proyecto tres.",
    imagen: "https://images.unsplash.com/photo-1507146426996-ef05306b995a?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cGVycml0b3xlbnwwfHwwfHx8MA%3D%3Dg",
    links: {
      youtube: "https://youtube.com/proyecto3",
      instagram: "https://instagram.com/proyecto3"
    }
  }
];

// Simula una función que obtiene el portafolio
export async function getPortafolio(): Promise<PortafolioItem[]> {
  // Simula una espera de red
  return new Promise(resolve => {
    setTimeout(() => resolve(mockPortafolio), 500);
  });
}