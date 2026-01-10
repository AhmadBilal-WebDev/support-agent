import { useQueryClient } from '@tanstack/react-query';

import { useFrontendAxiosClient } from '@/lib/axios-api-client';

import { useAppMutation } from '../base';

const UPDATE_USER_STATUS_URL = `/user/status`;

export const useUpdateUserStatus = () => {
  const queryClient = useQueryClient();
  return useAppMutation<{ data: any }, { userId: string; status: string }>({
    mutationKey: ['UPDATE_USER_STATUS'],
    showLoading: true,
    mutationFn: async ({
      userId,
      status,
    }: {
      userId: string;
      status: string;
    }) => {
      return await useFrontendAxiosClient.put(UPDATE_USER_STATUS_URL, {
        status,
        userId,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['GET_KYC_USERS'] });
    },
  });
};
