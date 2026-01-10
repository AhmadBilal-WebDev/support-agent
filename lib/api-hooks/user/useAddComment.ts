import { useQueryClient } from '@tanstack/react-query';

import { useFrontendAxiosClient } from '@/lib/axios-api-client';

import { useAppMutation } from '../base';

const ADD_COMMENT_URL = `/user/comment`;

export const useAddComment = () => {
  const queryClient = useQueryClient();
  return useAppMutation<{ data: any }, { userId: string; comment: string }>({
    mutationKey: ['ADD_USER_COMMENT'],
    showLoading: true,
    mutationFn: async ({
      userId,
      comment,
    }: {
      userId: string;
      comment: string;
    }) => {
      return await useFrontendAxiosClient.post(ADD_COMMENT_URL, {
        userId,
        comment,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['GET_KYC_USERS'] });
    },
  });
};
