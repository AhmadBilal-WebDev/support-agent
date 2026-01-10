import { Customer } from '@/components/kyc/types';
import { useFrontendAxiosClient } from '@/lib/axios-api-client';

import { useAppQuery } from '../base';

const GET_USER_BY_ID_URL = `/user`;

export const useFindUserById = (userId: string | number) => {
  return useAppQuery<{ data: Customer }>({
    queryKey: ['GET_USER_BY_ID', userId],
    showLoading: true,
    queryFn: async () => {
      return useFrontendAxiosClient.get(`${GET_USER_BY_ID_URL}/${userId}`);
    },
    enabled: !!userId, // Only run the query if userId is provided
  });
};
