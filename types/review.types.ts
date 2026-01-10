export interface Review {
  id: string;
  appointmentId: string;
  clientId: string;
  lawyerId: string;
  rating: number;
  comment?: string;
  createdAt: string;
  updatedAt: string;
  client: {
    id: string;
    firstName: string;
    lastName: string;
    profilePicture?: string;
  };
  lawyer: {
    id: string;
    firstName: string;
    lastName: string;
    specialty?: string;
  };
}

export interface CreateReviewRequest {
  appointmentId: string;
  rating: number;
  comment: string;
}

export interface UpdateReviewRequest {
  rating?: number;
  comment?: string;
}

export interface ReviewFilterRequest {
  lawyerId?: string;
  clientId?: string;
  appointmentId?: string;
  rating?: number;
  page?: number;
  limit?: number;
}

export interface ReviewStats {
  averageRating: number;
  totalReviews: number;
}
