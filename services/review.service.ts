import { useFrontendAxiosClient, ApiClient } from "../lib/axios-api-client";
import {
  Review,
  CreateReviewRequest,
  UpdateReviewRequest,
  ReviewFilterRequest,
  ReviewStats,
} from "../types/review.types";

export class ReviewService {
  private apiClient: ApiClient;

  constructor() {
    this.apiClient = useFrontendAxiosClient;
  }

  async createReview(data: CreateReviewRequest): Promise<Review> {
    const response = await this.apiClient.post("/reviews/", data);
    return response.data.data;
  }

  async getReviews(filters?: ReviewFilterRequest): Promise<Review[]> {
    const params = new URLSearchParams();
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          params.append(key, value.toString());
        }
      });
    }

    const response = await this.apiClient.get(`/reviews/?${params.toString()}`);
    return response.data.data;
  }

  async getReviewById(id: string): Promise<Review> {
    const response = await this.apiClient.get(`/reviews/${id}`);
    return response.data.data;
  }

  async updateReview(id: string, data: UpdateReviewRequest): Promise<Review> {
    const response = await this.apiClient.put(`/reviews/${id}`, data);
    return response.data.data;
  }

  async deleteReview(id: string): Promise<void> {
    await this.apiClient.delete(`/reviews/${id}`);
  }

  async getReviewsWithFilter(
    id: string,
    rating: number,
    page: number,
    limit: number
  ) {
    const response = await this.apiClient.get(
      `/reviews/?${id}&rating=${rating}&page=${page}&limit=${limit}`
    );
    return response.data.data;
  }

  async getLawyerReviews(lawyerId: string): Promise<{
    reviews: Review[];
    stats: ReviewStats;
  }> {
    const response = await this.apiClient.get(`/reviews/lawyer/${lawyerId}`);
    return response.data.data;
  }

  async getReviewByAppointment(appointmentId: string): Promise<Review | null> {
    try {
      const response = await this.apiClient.get(
        `/reviews/appointment/${appointmentId}`
      );
      return response.data.data;
    } catch {
      return null;
    }
  }

  validateComment(comment: string): { isValid: boolean; errors: string[] } {
    const errors: string[] = [];

    if (comment.length > 200) {
      errors.push("Review comment must be 200 characters or less");
    }

    const phoneRegex = /(\+?[\d\s\-\(\)]{10,}|[\d\-\(\)\s]{10,})/g;
    if (phoneRegex.test(comment)) {
      errors.push("Phone numbers are not allowed in reviews");
    }

    const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;
    if (emailRegex.test(comment)) {
      errors.push("Email addresses are not allowed in reviews");
    }

    const urlRegex =
      /(https?:\/\/[^\s]+|www\.[^\s]+|[a-zA-Z0-9-]+\.(com|org|net|gov|edu|pk|in)[^\s]*)/gi;
    if (urlRegex.test(comment)) {
      errors.push("URLs and links are not allowed in reviews");
    }
    const onlyNumbersRegex = /^\s*[\d\s\-\+\(\)\.]+\s*$/;
    if (comment.trim().length > 0 && onlyNumbersRegex.test(comment)) {
      errors.push("Review cannot contain only numbers");
    }

    return {
      isValid: errors.length === 0,
      errors,
    };
  }
}

export const reviewService = new ReviewService();
