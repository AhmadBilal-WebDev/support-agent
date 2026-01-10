import { useFrontendAxiosClient } from '@/lib/axios-api-client';

import { useAppMutation } from '../base';

const UPDATE_USER_KYC_URL = `/kyc/update-user-kyc`;

type KycFormData = {
  documentType: string;
  documentIdNumber: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  nationality: string;
  addressLine1: string;
  addressLine2: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  file: File;
};

export const useMutateKycUser = () => {
  return useAppMutation<{ data: any }, KycFormData>({
    mutationKey: ['UPDATE_USER_KYC'],
    showLoading: true,
    mutationFn: async (payload) => {
      const formData = new FormData();
      formData.append('documentType', payload.documentType);
      formData.append('documentIdNumber', payload.documentIdNumber);
      formData.append('firstName', payload.firstName);
      formData.append('lastName', payload.lastName);
      formData.append('dateOfBirth', payload.dateOfBirth);
      formData.append('nationality', payload.nationality);
      formData.append('addressLine1', payload.addressLine1);
      formData.append('addressLine2', payload.addressLine2);
      formData.append('city', payload.city);
      formData.append('state', payload.state);
      formData.append('postalCode', payload.postalCode);
      formData.append('country', payload.country);
      formData.append('file', payload.file);

      return useFrontendAxiosClient.post(UPDATE_USER_KYC_URL, formData);
    },
  });
};
