import { useCallback } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { doctorService, INITIAL_STATS } from '../services/doctorService';
import type { DoctorStatItem } from '../types';

export const useDoctorStats = () => {
  const queryClient = useQueryClient();

  const { data: stats = INITIAL_STATS, isLoading: loading } = useQuery<DoctorStatItem[]>({
    queryKey: ['doctor', 'stats'],
    queryFn: () => doctorService.getStats(),
  });

  const refreshStats = useCallback(async () => {
    await queryClient.invalidateQueries({ queryKey: ['doctor', 'stats'] });
  }, [queryClient]);

  return { stats, loading, refreshStats };
};
