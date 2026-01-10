import Cookies from 'js-cookie';

import { useFrontendAxiosClient } from '@/lib/axios-api-client';

import { useAppQuery } from '../base';

const GET_USER_INFO_URL = `/user/info`;

// session-token

export const useGetUserInfo = () => {
  const token = Cookies.get('session-token'); // Replace "authToken" with your cookie name

  return useAppQuery<{ data: any }>({
    queryKey: ['GET_USER_INFO'],
    showLoading: true,
    enabled: !!token,
    queryFn: async () => {
      return useFrontendAxiosClient.get(GET_USER_INFO_URL);
    },
  });
};
