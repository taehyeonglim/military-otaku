import { useState, useEffect } from 'react';

const STORAGE_KEY = 'ww2_favorite_weapon_ids';

export function useFavorites() {
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
    } catch {}
  }, [favorites]);

  const toggleFavorite = (weaponId: string) => {
    setFavorites((prev) =>
      prev.includes(weaponId) ? prev.filter((id) => id !== weaponId) : [...prev, weaponId]
    );
  };

  const isFavorite = (weaponId: string) => favorites.includes(weaponId);

  return { favorites, toggleFavorite, isFavorite };
}
