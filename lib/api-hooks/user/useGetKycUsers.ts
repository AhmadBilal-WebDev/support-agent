// import { Customer } from '@/components/kyc/types';
import { useFrontendAxiosClient } from '@/lib/axios-api-client';

import { useAppQuery } from '../base';

const GET_KYC_USERS_URL = (role: any) =>
  `/user/all${role ? `?role=${role}` : ''}`;

export const useGetKycUsers = ({ role }: any, options = {}) => {
  return useAppQuery<{ data: any[] }>({
    queryKey: ["GET_KYC_USERS"],
    showLoading: true,
    queryFn: async () => {
      return useFrontendAxiosClient.get(GET_KYC_USERS_URL(role));
    },
    ...options,
  });
};


export const getAllLawyers = () => {
  return useAppQuery<{ data: any[] }>({
    queryKey: ["GET_ALL_LAWYERS"],
    showLoading: true,
    queryFn: async () => {
      return useFrontendAxiosClient.get(`/lawyers/all`);
    },
  });
};

export const getLawyerById = (id: string | number) => {
  return useAppQuery<{ data: any }>({
    queryKey: ["GET_LAWYER_BY_ID", id],
    showLoading: true,
    queryFn: async () => {
      return useFrontendAxiosClient.get(`/lawyers/${id}`);
    },
  });
};

export const getAllTopLawyers = () => {
  return useAppQuery<{ data: any[] }>({
    queryKey: ["GET_ALL_TOP_LAWYERS"],
    showLoading: true,
    queryFn: async () => {
      return useFrontendAxiosClient.get(`/lawyers/top`);
    },
  });
};
