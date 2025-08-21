// lib/get-banner.ts

export interface BannerData {
  imagen: string;
  link: string;
  alt?: string;
  activo?: boolean;
}

// Función para obtener datos del banner
export const getBanner = async (): Promise<BannerData | null> => {
  try {
    
    // Ejemplo con datos estáticos (reemplaza con tu lógica real)
    const bannerData: BannerData = {
      imagen: "https://i.ytimg.com/vi/lYoRPwiOR0I/maxresdefault.jpg",
      link: "https://www.youtube.com/watch?v=lYoRPwiOR0I",
      alt: "Nuevo Single de Héctor La Clave",
      activo: true
    };

    // Solo retornar si el banner está activo
    if (bannerData.activo) {
      return bannerData;
    }
    
    return null;

  } catch (error) {
    console.error('Error fetching banner data:', error);
    return null;
  }
};

// Función para verificar si el banner debe mostrarse
export const shouldShowBanner = (): boolean => {
  try {
    const dismissedData = localStorage.getItem('banner_dismissed');
    
    if (!dismissedData) {
      return true; // Primera vez, mostrar banner
    }

    const { timestamp } = JSON.parse(dismissedData);
    const now = new Date().getTime();
    const oneWeekMs = 7 * 24 * 60 * 60 * 1000;

    // Mostrar si ha pasado más de una semana
    return (now - timestamp) >= oneWeekMs;
  } catch (error) {
    console.error('Error checking banner status:', error);
    return true; // En caso de error, mostrar banner
  }
};

// Función para marcar el banner como cerrado
export const dismissBanner = (): void => {
  try {
    const dismissData = {
      timestamp: new Date().getTime()
    };
    localStorage.setItem('banner_dismissed', JSON.stringify(dismissData));
  } catch (error) {
    console.error('Error dismissing banner:', error);
  }
};