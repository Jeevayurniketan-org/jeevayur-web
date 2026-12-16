import { useEffect } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import type { GalleryItem, GalleryCategory } from '../types';
import { galleryService } from '../services/galleryService';

export const usePublicGallery = (category?: GalleryCategory) => {
  const queryClient = useQueryClient();

  useEffect(() => {
    return galleryService.subscribe(() => {
      queryClient.invalidateQueries({ queryKey: ['gallery', 'public'] });
    });
  }, [queryClient]);

  const { data: items = [], isLoading } = useQuery<GalleryItem[]>({
    queryKey: ['gallery', 'public', category ?? 'all'],
    queryFn: async () => {
      const res = await galleryService.getItems(category);
      return res.items;
    },
    initialData: () => {
      const cached = galleryService.getCachedItems();
      const filtered = category ? cached.filter((i) => i.category === category) : cached;
      return filtered.length > 0 ? filtered : undefined;
    },
  });

  return { items, isLoading };
};
