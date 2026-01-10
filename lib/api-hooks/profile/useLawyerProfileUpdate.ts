import { useQueryClient } from '@tanstack/react-query';
import { useFrontendAxiosClient } from "@/lib/axios-api-client";
import { useAppMutation } from "../base";
import { useAppContext } from "@/lib/app-context";

const UPDATE_LAWYER_PROFILE = `/user/lawyer-fields`;

type LawyerProfileData = {
    userId?: string;
    lawyerAbout?: string;
    experience?: string | number;
    consultationFee?: number;
    education?: any;
    awards?: any;
    publications?: any;
    languages?: any;
};

export const useUpdateLawyerProfile = () => {
    const queryClient = useQueryClient();
    const { state, dispatch } = useAppContext();

    return useAppMutation<{ data: any }, LawyerProfileData>({
        mutationKey: ["UPDATE_LAWYER_PROFILE"],
        showLoading: true,
        mutationFn: async (payload) => {
            const data: any = {};
            if (payload.userId) data.userId = payload.userId;
            if (payload.lawyerAbout !== undefined) data.lawyerAbout = payload.lawyerAbout;
            if (payload.experience !== undefined) data.experience = payload.experience;
            if (payload.consultationFee !== undefined) data.consultationFee = payload.consultationFee;
            if (payload.education !== undefined) data.education = payload.education;
            if (payload.awards !== undefined) data.awards = payload.awards;
            if (payload.publications !== undefined) data.publications = payload.publications;
            if (payload.languages !== undefined) data.languages = payload.languages;

            return useFrontendAxiosClient.put(UPDATE_LAWYER_PROFILE, data);
        },
        onSuccess: (response, variables) => {
            // Update local user state if present
            if (state.user) {
                const updatedUser = {
                    ...state.user,
                    lawyerAbout: variables.lawyerAbout ?? state.user.lawyerAbout,
                    experience: variables.experience ?? state.user.experience,
                    consultationFee: variables.consultationFee ?? state.user.consultationFee,
                    education: variables.education ?? state.user.education,
                    awards: variables.awards ?? state.user.awards,
                    publications: variables.publications ?? state.user.publications,
                    languages: variables.languages ?? state.user.languages,
                };
                dispatch({ type: 'SET_USER', payload: updatedUser });
            }

            queryClient.invalidateQueries({ queryKey: ['GET_USER_INFO'] });
            queryClient.invalidateQueries({ queryKey: ['GET_USER'] });
        },
        onError: (error) => {
            console.error('Lawyer profile update error:', error);
        }
    });
};
