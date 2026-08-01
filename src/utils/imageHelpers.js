// GLIMMER Master Heritage Visual Assets — Authentic Tamil Nadu Documentary Photography

export const HERITAGE_ASSETS = {
  // Master Artisan Portraits (Consistent Visual Identity)
  ARTISAN_SHARU: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80', // Master Sthapathi Sharu in Swamimalai workshop
  ARTISAN_HEMA: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=600&q=80', // Master Artist Hema in Thanjavur studio

  // Craft Process & Workshop Imagery
  THANJAVUR_HERO_GOLD: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=1200&q=80',
  THANJAVUR_PAINTING: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=800&q=80',
  THANJAVUR_PALACE_WORKSHOP: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=1000&q=80',
  
  SWAMIMALAI_BRONZE: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
  KANCHIPURAM_SILK: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80',
  TEMPLE_JEWELLERY: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80',
  CHETTINAD_WOODEN_BOX: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=800&q=80',
  PATTAMADAI_MAT: 'https://images.unsplash.com/photo-1605007493699-af65834f8a00?auto=format&fit=crop&w=800&q=80',
  KOLAM_WRAPPING: 'https://images.unsplash.com/photo-1605007493699-af65834f8a00?auto=format&fit=crop&w=400&q=80',
  CERTIFICATE_SEAL: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=400&q=80',

  // Patron & General Icons
  PATRON_ARJUN: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
};

export const getImageUrl = (url, fallback = HERITAGE_ASSETS.THANJAVUR_HERO_GOLD) => {
  if (!url || typeof url !== 'string' || url.trim() === '') return fallback;
  return url;
};

export const handleImageError = (e, fallback = HERITAGE_ASSETS.THANJAVUR_HERO_GOLD) => {
  if (e && e.currentTarget) {
    e.currentTarget.onerror = null;
    e.currentTarget.src = fallback;
  }
};
