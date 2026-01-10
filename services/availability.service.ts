import { useFrontendAxiosClient, ApiClient } from "../lib/axios-api-client";

export interface SetAvailabilityRequest {
  dayOfWeek: number;
  startTime: string;
  endTime: string;
  isAvailable: boolean;
  breakTimes?: Array<{
    startTime: string;
    endTime: string;
  }>;
}

export interface BulkSetAvailabilityRequest {
  availabilities: SetAvailabilityRequest[];
}

export interface GetAvailableSlotsRequest {
  date: string;
  duration?: number;
}

export interface BlockTimeSlotRequest {
  date: string;
  startTime: string;
  endTime: string;
  reason?: string;
}

export interface AvailabilitySlot {
  time: string;
  isAvailable: boolean;
  isBooked: boolean;
}

export interface WeeklyAvailability {
  dayOfWeek: number;
  dayName: string;
  isAvailable: boolean;
  startTime?: string;
  endTime?: string;
  breakTimes: Array<{
    startTime: string;
    endTime: string;
  }>;
  bookedSlots: Array<{
    time: string;
    clientName: string;
  }>;
}

export interface LawyerAvailability {
  id: string;
  lawyerId: string;
  dayOfWeek: number;
  startTime: string;
  endTime: string;
  isAvailable: boolean;
  breakTimes: Array<{
    startTime: string;
    endTime: string;
  }>;
  createdAt: string;
  updatedAt: string;
}

export class AvailabilityService {
  private apiClient: ApiClient;

  constructor() {
    this.apiClient = useFrontendAxiosClient;
  }

  // Set lawyer availability for a specific day
  async setAvailability(
    data: SetAvailabilityRequest
  ): Promise<LawyerAvailability> {
    const response = await this.apiClient.post("/availability/set", data);
    return response.data?.data || response.data;
  }

  // Set bulk availability for multiple days
  async setBulkAvailability(
    data: BulkSetAvailabilityRequest
  ): Promise<LawyerAvailability[]> {
    const response = await this.apiClient.post("/availability/bulk", data);
    return response.data?.data || response.data;
  }

  // Get available time slots for a lawyer on a specific date
  async getAvailableSlots(
    lawyerId: string,
    params: GetAvailableSlotsRequest
  ): Promise<AvailabilitySlot[]> {
    const queryParams = new URLSearchParams();
    queryParams.append("date", params.date);
    if (params.duration) {
      queryParams.append("duration", params.duration.toString());
    }

    const response = await this.apiClient.get(
      `/availability/slots/${lawyerId}?${queryParams.toString()}`
    );
    // Ensure we always return an array, never undefined
    // Backend returns: { success: true, data: { slots: [...] } }
    return response.data?.data?.slots || [];
  }

  // Get weekly availability overview for a lawyer
  async getWeeklyAvailability(lawyerId: string): Promise<WeeklyAvailability[]> {
    const response = await this.apiClient.get(
      `/availability/weekly/${lawyerId}`
    );
    return response.data?.data || response.data;
  }

  // Block a specific time slot
  async blockTimeSlot(
    data: BlockTimeSlotRequest
  ): Promise<{ success: boolean; message: string }> {
    const response = await this.apiClient.post("/availability/block", data);
    return response.data?.data || response.data;
  }

  // Delete availability for a specific day
  async deleteAvailability(
    dayOfWeek: number
  ): Promise<{ success: boolean; message: string }> {
    const response = await this.apiClient.delete(`/availability/${dayOfWeek}`);
    return response.data?.data || response.data;
  }

  // Get public lawyer availability (for clients)
  async getPublicAvailability(lawyerId: string): Promise<WeeklyAvailability[]> {
    const response = await this.apiClient.get(
      `/availability/public/${lawyerId}`
    );
    return response.data?.data || response.data;
  }
}
