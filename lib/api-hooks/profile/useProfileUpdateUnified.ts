import { useQueryClient } from '@tanstack/react-query';
import { useFrontendAxiosClient } from "@/lib/axios-api-client";
import { useAppMutation } from "../base";
import { useAppContext } from "@/lib/app-context";

const UPDATE_PROFILE_UNIFIED = `/user/profile-unified`;

type UnifiedProfileData = {
    // User profile fields
    firstName?: string;
    lastName?: string;
    profile_picture?: string;
    password?: string;

    // Lawyer-specific fields
    education?: any;
    languages?: any;
    awards?: any;
    publications?: any;
    specialty?: string;
    lawyerAbout?: string;
    experience?: string | number;
    consultationFee?: number;
    practiceAreas?: any;
};

export const useUpdateProfileUnified = () => {
    const queryClient = useQueryClient();
    const { state, dispatch } = useAppContext();

    return useAppMutation<{ data: any }, UnifiedProfileData>({
        mutationKey: ["UPDATE_PROFILE_UNIFIED"],
        showLoading: true,
        mutationFn: async (payload) => {
            const updateData: any = {};

            // User profile fields
            if (payload.firstName) updateData.firstName = payload.firstName;
            if (payload.lastName) updateData.lastName = payload.lastName;
            if (payload.profile_picture) updateData.profile_picture = payload.profile_picture;
            if (payload.password && payload.password.trim() !== "") {
                updateData.password = payload.password;
            }

            // Lawyer-specific fields
            if (payload.education !== undefined) updateData.education = payload.education;
            if (payload.languages !== undefined) updateData.languages = payload.languages;
            if (payload.awards !== undefined) updateData.awards = payload.awards;
            if (payload.publications !== undefined) updateData.publications = payload.publications;
            if (payload.specialty !== undefined) updateData.specialty = payload.specialty;
            if (payload.lawyerAbout !== undefined) updateData.lawyerAbout = payload.lawyerAbout;
            if (payload.experience !== undefined) updateData.experience = payload.experience;
            if (payload.consultationFee !== undefined) updateData.consultationFee = payload.consultationFee;
            if (payload.practiceAreas !== undefined) updateData.practiceAreas = payload.practiceAreas;

            return useFrontendAxiosClient.put(UPDATE_PROFILE_UNIFIED, updateData);
        },
        onSuccess: (response, variables) => {
            // Update local user state with all provided fields
            if (state.user) {
                const updatedUser: any = {
                    ...state.user,
                    // User fields
                    firstName: variables.firstName || state.user.firstName,
                    lastName: variables.lastName || state.user.lastName,
                    profilePicture: variables.profile_picture || state.user.profilePicture,
                    // Lawyer fields
                    education: variables.education !== undefined ? variables.education : (state.user as any).education,
                    languages: variables.languages !== undefined ? variables.languages : (state.user as any).languages,
                    awards: variables.awards !== undefined ? variables.awards : (state.user as any).awards,
                    publications: variables.publications !== undefined ? variables.publications : (state.user as any).publications,
                    specialty: variables.specialty || (state.user as any).specialty,
                    lawyerAbout: variables.lawyerAbout || (state.user as any).lawyerAbout,
                    experience: variables.experience !== undefined ? variables.experience : (state.user as any).experience,
                    consultationFee: variables.consultationFee !== undefined ? variables.consultationFee : (state.user as any).consultationFee,
                    practiceAreas: variables.practiceAreas !== undefined ? variables.practiceAreas : (state.user as any).practiceAreas,
                };
                dispatch({ type: "SET_USER", payload: updatedUser });
            }

            // Invalidate queries to refetch fresh data
            queryClient.invalidateQueries({ queryKey: ['GET_USER_INFO'] });
            queryClient.invalidateQueries({ queryKey: ['GET_USER'] });
        },
        onError: (error) => {
            console.error("Profile update error:", error);
            console.error("Error response:", error.response?.data);
            console.error("Error status:", error.response?.status);
        }
    });
};
