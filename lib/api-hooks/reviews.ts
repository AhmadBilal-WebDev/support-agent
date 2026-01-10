import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { reviewService } from "@/services/review.service";
import {
  CreateReviewRequest,
  UpdateReviewRequest,
  ReviewFilterRequest,
} from "@/types/review.types";
import toast from "react-hot-toast";

// Get reviews with filters
export function useGetReviews(filters?: ReviewFilterRequest) {
  return useQuery({
    queryKey: ["reviews", filters],
    queryFn: () => reviewService.getReviews(filters),
    staleTime: 5 * 60 * 1000,
  });
}

// Get review by ID
export function useGetReview(id: string) {
  return useQuery({
    queryKey: ["review", id],
    queryFn: () => reviewService.getReviewById(id),
    enabled: !!id,
  });
}

// Get lawyer reviews and stats
export function useGetLawyerReviews(lawyerId: string) {
  return useQuery({
    queryKey: ["lawyer-reviews", lawyerId],
    queryFn: () => reviewService.getLawyerReviews(lawyerId),
    enabled: !!lawyerId,
    staleTime: 5 * 60 * 1000,
  });
}

// get filter reviews 
export function useGetReviewsWithFilter(
  lawyerId: string,
  rating: number,
  page: number = 1,
  limit: number = 10
) {
  return useQuery({
    queryKey: ["reviews-filter", lawyerId, rating, page, limit],
    queryFn: () =>
      reviewService.getReviewsWithFilter(lawyerId, rating, page, limit),
    enabled: !!lawyerId && !!rating,
    staleTime: 5 * 60 * 1000,
  });
}

// Get existing review for an appointment
export function useGetReviewByAppointment(appointmentId: string) {
  return useQuery({
    queryKey: ["review-by-appointment", appointmentId],
    queryFn: () => reviewService.getReviewByAppointment(appointmentId),
    enabled: !!appointmentId,
    staleTime: 5 * 60 * 1000,
  });
}

// Create review mutation
export function useCreateReview() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateReviewRequest) => reviewService.createReview(data),
    onSuccess: (review) => {
      queryClient.invalidateQueries({ queryKey: ["reviews"] });
      queryClient.invalidateQueries({
        queryKey: ["lawyer-reviews", review.lawyerId],
      });
      queryClient.invalidateQueries({
        queryKey: ["lawyer-review-stats", review.lawyerId],
      });
      queryClient.invalidateQueries({
        queryKey: ["can-review", review.appointmentId],
      });
      queryClient.invalidateQueries({
        queryKey: ["review-by-appointment", review.appointmentId],
      });

      toast.success("Review submitted successfully!");
    },
    onError: (error: any) => {
      const message =
        error.response?.data?.message || "Failed to submit review";
      toast.error(message);
    },
  });
}

// Update review mutation
export function useUpdateReview() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateReviewRequest }) =>
      reviewService.updateReview(id, data),
    onSuccess: (review) => {
      queryClient.invalidateQueries({ queryKey: ["reviews"] });
      queryClient.invalidateQueries({
        queryKey: ["review", review.id],
      });
      queryClient.invalidateQueries({
        queryKey: ["lawyer-reviews", review.lawyerId],
      });
      queryClient.invalidateQueries({
        queryKey: ["lawyer-review-stats", review.lawyerId],
      });

      toast.success("Review updated successfully!");
    },
    onError: (error: any) => {
      const message =
        error.response?.data?.message || "Failed to update review";
      toast.error(message);
    },
  });
}

// Delete review mutation
export function useDeleteReview() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => reviewService.deleteReview(id),
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: ["reviews"] });
      queryClient.removeQueries({ queryKey: ["review", id] });

      toast.success("Review deleted successfully!");
    },
    onError: (error: any) => {
      const message =
        error.response?.data?.message || "Failed to delete review";
      toast.error(message);
    },
  });
}
