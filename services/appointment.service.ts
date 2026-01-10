import { useFrontendAxiosClient, ApiClient } from "../lib/axios-api-client";

export interface CreateAppointmentRequest {
  lawyerId: string;
  appointmentDate: string;
  appointmentTime: string;
  duration?: number;
  consultationFee?: number;
  caseDetails?: string;
}

export interface UpdateAppointmentRequest {
  status?: string;
  caseDetails?: string;
  notes?: string;
}

export interface RescheduleAppointmentRequest {
  newAppointmentDate: string;
  newAppointmentTime: string;
  reason?: string;
}

export interface AppointmentFilterRequest {
  clientId?: string;
  lawyerId?: string;
  status?: string;
  fromDate?: string;
  toDate?: string;
  search?: string;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
  page?: number;
  limit?: number;
}

export interface Appointment {
  id: string;
  clientId: string;
  lawyerId: string;
  appointmentDate: string;
  appointmentTime: string;
  duration: number;
  consultationFee: number;
  status: string;
  caseDetails?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
  client: {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
  };
  lawyer: {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    specialty?: string;
    consultationFee: number;
  };
  payment?: {
    id: string;
    amount: number;
    paymentMethod: string;
    status: string;
    paidAt?: string;
  };
}

export class AppointmentService {
  private apiClient: ApiClient;

  constructor() {
    this.apiClient = useFrontendAxiosClient;
  }

  // Create new appointment
  async createAppointment(
    data: CreateAppointmentRequest
  ): Promise<Appointment> {
    const response = await this.apiClient.post("/appointments/", data);
    return response.data.data;
  }

  // Get appointments with filters
  async getAppointments(
    filters?: AppointmentFilterRequest
  ): Promise<Appointment[]> {
    const params = new URLSearchParams();
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value) params.append(key, value);
      });
    }

    const response = await this.apiClient.get(
      `/appointments/?${params.toString()}`
    );
    return response.data.data;
  }

  // Get user's appointments
  async getUserAppointments(): Promise<Appointment[]> {
    const response = await this.apiClient.get("/appointments/my-appointments");
    const dashboard = response.data.data;

    // The backend returns a dashboard object with grouped appointments
    // We need to flatten it into a single array
    if (dashboard && typeof dashboard === "object") {
      const allAppointments: Appointment[] = [];

      // Combine all appointment arrays from the dashboard
      if (dashboard.upcoming) allAppointments.push(...dashboard.upcoming);
      if (dashboard.pending) allAppointments.push(...dashboard.pending);
      if (dashboard.completed) allAppointments.push(...dashboard.completed);
      if (dashboard.cancelled) allAppointments.push(...dashboard.cancelled);

      // Remove duplicates by id (in case an appointment appears in multiple categories)
      const uniqueAppointments = allAppointments.filter(
        (appointment, index, self) =>
          index === self.findIndex((a) => a.id === appointment.id)
      );

      return uniqueAppointments;
    }

    // Fallback: if data structure is unexpected, return empty array
    return [];
  }

  // Get appointment by ID
  async getAppointmentById(id: string): Promise<Appointment> {
    const response = await this.apiClient.get(`/appointments/${id}`);
    return response.data.data;
  }

  // Update appointment
  async updateAppointment(
    id: string,
    data: UpdateAppointmentRequest
  ): Promise<Appointment> {
    const response = await this.apiClient.put(`/appointments/${id}`, data);
    return response.data.data;
  }

  // Cancel appointment
  async cancelAppointment(id: string, reason?: string): Promise<Appointment> {
    const response = await this.apiClient.post(`/appointments/${id}/cancel`, {
      reason,
    });
    return response.data.data;
  }

  // Reschedule appointment
  async rescheduleAppointment(
    id: string,
    data: RescheduleAppointmentRequest
  ): Promise<Appointment> {
    const response = await this.apiClient.post(
      `/appointments/${id}/reschedule`,
      data
    );
    return response.data.data;
  }

  // Accept appointment (for lawyers)
  async acceptAppointment(id: string): Promise<Appointment> {
    const response = await this.apiClient.post(`/appointments/${id}/accept`);
    return response.data.data;
  }
}
