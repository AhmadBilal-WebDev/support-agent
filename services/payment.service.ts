import { useFrontendAxiosClient, ApiClient } from "../lib/axios-api-client";

export interface ProcessPaymentRequest {
  appointmentId: string;
  amount: number;
  paymentMethod: string;
  paymentDetails?: {
    cardNumber?: string;
    expiryMonth?: number;
    expiryYear?: number;
    cvv?: string;
    cardHolderName?: string;
  };
}

export interface RefundPaymentRequest {
  paymentId: string;
  amount?: number;
  reason?: string;
}

export interface Payment {
  id: string;
  appointmentId: string;
  userId: string;
  amount: number;
  paymentMethod: string;
  status: string;
  transactionId?: string;
  gatewayResponse?: any;
  paidAt?: string;
  refundedAt?: string;
  refundAmount?: number;
  refundReason?: string;
  createdAt: string;
  updatedAt: string;
  appointment: {
    id: string;
    appointmentDate: string;
    appointmentTime: string;
    lawyer: {
      firstName: string;
      lastName: string;
      specialty?: string;
    };
  };
}

export interface PaymentStats {
  totalRevenue: number;
  totalPayments: number;
  totalRefunds: number;
  averageTransactionAmount: number;
  paymentMethods: Array<{
    method: string;
    count: number;
    totalAmount: number;
  }>;
  monthlyStats: Array<{
    month: string;
    revenue: number;
    payments: number;
    refunds: number;
  }>;
}

export class PaymentService {
  private apiClient: ApiClient;

  constructor() {
    this.apiClient = useFrontendAxiosClient;
  }

  // Process payment for an appointment
  async processPayment(data: ProcessPaymentRequest): Promise<Payment> {
    const response = await this.apiClient.post("/payments/process", data);
    return response.data;
  }

  // Process refund for a payment
  async processRefund(data: RefundPaymentRequest): Promise<Payment> {
    const response = await this.apiClient.post("/payments/refund", data);
    return response.data;
  }

  // Get payment by ID
  async getPaymentById(id: string): Promise<Payment> {
    const response = await this.apiClient.get(`/payments/${id}`);
    return response.data;
  }

  // Get payments by appointment ID
  async getPaymentsByAppointment(appointmentId: string): Promise<Payment[]> {
    const response = await this.apiClient.get(
      `/payments/appointment/${appointmentId}`
    );
    return response.data;
  }

  // Get user's payments
  async getUserPayments(): Promise<Payment[]> {
    const response = await this.apiClient.get("/payments/user/my-payments");
    return response.data;
  }

  // Get payment statistics (admin only)
  async getPaymentStats(): Promise<PaymentStats> {
    const response = await this.apiClient.get("/payments/admin/stats");
    return response.data;
  }
}
