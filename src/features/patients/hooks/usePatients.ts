import { useCallback } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import type { Patient, PatientStatus } from '../types';
import { patientService, type PatientFilterQuery } from '../services/patientService';

export const usePatients = (initialQuery?: PatientFilterQuery) => {
  const queryClient = useQueryClient();
  const queryKey = ['patients', initialQuery || {}] as const;

  const { data, isLoading: loading } = useQuery({
    queryKey,
    queryFn: () => patientService.getPatients(initialQuery),
  });

  const patients = data?.patients ?? [];
  const total = data?.total ?? 0;
  const counts = {
    All: data?.counts.all ?? 0,
    Completed: data?.counts.completed ?? 0,
    Uncompleted: data?.counts.uncompleted ?? 0,
  };

  const fetchPatients = useCallback(async () => {
    await queryClient.invalidateQueries({ queryKey: ['patients'] });
  }, [queryClient]);

  const addPatient = useCallback(async (newPatient: Omit<Patient, 'id'>) => {
    const created = await patientService.addPatient(newPatient);
    await queryClient.invalidateQueries({ queryKey: ['patients'] });
    return created;
  }, [queryClient]);

  const updatePatientStatus = useCallback(async (id: number | string, status: PatientStatus) => {
    const updated = await patientService.updatePatientStatus(id, status);
    await queryClient.invalidateQueries({ queryKey: ['patients'] });
    return updated;
  }, [queryClient]);

  return {
    patients,
    total,
    counts,
    loading,
    addPatient,
    updatePatientStatus,
    fetchPatients,
    refresh: fetchPatients,
  };
};
