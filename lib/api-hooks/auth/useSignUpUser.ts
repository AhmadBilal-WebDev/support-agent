import { useFrontendAxiosClient } from '@/lib/axios-api-client';
import { useAppMutation } from '../base';

const SIGNUP_USER_URL = `/auth/signup`;

type SignUpFormData = {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
};

export const useMutateSignUpUser = () => {
  return useAppMutation<{ data: any }, SignUpFormData>({
    mutationKey: ['SIGNUP_USER'],
    showLoading: true,
    mutationFn: (payload) =>
      useFrontendAxiosClient.post(SIGNUP_USER_URL, payload),
  });
}; 