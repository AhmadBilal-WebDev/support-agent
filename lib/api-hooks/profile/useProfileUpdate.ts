import { useQueryClient } from '@tanstack/react-query';
import { useFrontendAxiosClient } from "@/lib/axios-api-client";
import { useAppMutation } from "../base";
import { useAppContext } from "@/lib/app-context"; 

const UPDATE_USER_PROFILE = `/user/profile`;

type UserProfileData = {
  firstName?: string;
  lastName?: string;
  role?: string;
  password?: string;
  profileImage?: string;
};

export const useUpdateUserProfile = () => {
  const queryClient = useQueryClient();
  const { state, dispatch } = useAppContext();
  
  return useAppMutation<{ data: any }, UserProfileData>({
    mutationKey: ["UPDATE_USER_PROFILE"],
    showLoading: true,
    mutationFn: async (payload) => {
      const updateData: any = {};
      if (payload.firstName) updateData.firstName = payload.firstName;
      if (payload.lastName) updateData.lastName = payload.lastName;
      if (payload.role) updateData.role = payload.role;
      if (payload.password && payload.password.trim() !== "") {
        updateData.password = payload.password;
      }
      if (payload.profileImage) {
        updateData.profile_picture = payload.profileImage;
      }
      
      return useFrontendAxiosClient.put(UPDATE_USER_PROFILE, updateData);
    },
    onSuccess: (response, variables) => {

      
      if (state.user) {
        const updatedUser = {
          ...state.user,
          firstName: variables.firstName || state.user.firstName,
          lastName: variables.lastName || state.user.lastName,
          role: variables.role || state.user.role,
          profilePicture: variables.profileImage || state.user.profilePicture,
        };
        
        dispatch({ type: "SET_USER", payload: updatedUser });
  
      }
      
      // Invalidate queries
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