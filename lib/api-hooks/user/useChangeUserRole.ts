import { useQueryClient } from '@tanstack/react-query';
import { AxiosResponse } from 'axios';

import { useFrontendAxiosClient } from '@/lib/axios-api-client';

import { useAppMutation } from '../base';

interface ChangeRoleParams {
  userId: string;
  role: string;
}

export const useChangeUserRole = () => {
  const queryClient = useQueryClient();

  return useAppMutation<ChangeRoleParams, AxiosResponse>({
    mutationFn: async (variables: any) => {
      const { userId, role } = variables;
      return await useFrontendAxiosClient.put('/user/role', { userId, role });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['GET_KYC_USERS'] });
    },
    mutationKey: [],
  });
};
