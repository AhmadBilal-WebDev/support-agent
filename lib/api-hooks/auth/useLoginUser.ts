import { useFrontendAxiosClient } from '@/lib/axios-api-client';

import { useAppMutation } from '../base';

const LOGIN_USER_URL = `/auth/login`;

type LoginFormData = {
  email: string;
  password: string;
};

export const useMutateLoginUser = () => {
  return useAppMutation<{ data: any }, LoginFormData>({
    mutationKey: ['LOGIN_USER'],
    showLoading: true,
    mutationFn: (payload) =>
      useFrontendAxiosClient.post(LOGIN_USER_URL, payload),
  });
};
