import { useEffect } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { treatmentService } from '../services/treatmentService';
import { galleryService } from '@/features/gallery/services/galleryService';

export const useTreatments = (category = 'all', search = '') => {
  const queryClient = useQueryClient();

  useEffect(() => {
    return galleryService.subscribe(() => {
      queryClient.invalidateQueries({ queryKey: ['treatments'] });
    });
  }, [queryClient]);

  const { data: services = [], isLoading: loading } = useQuery({
    queryKey: ['treatments', 'services', category, search],
    queryFn: () => treatmentService.getServices({ category, search }),
  });

  const { data: faqs = [] } = useQuery({
    queryKey: ['treatments', 'faqs'],
    queryFn: () => treatmentService.getFaqs(),
  });

  return { services, faqs, loading };
};
