// lawyer.service.ts
import { ApiClient, useFrontendAxiosClient } from "../lib/axios-api-client";

/**
 * Lawyer data model
 */
export interface Lawyer {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  specialty?: string;
}

/**
 * Service for fetching lawyers
 */
export class LawyerService {
  private apiClient: ApiClient;

  constructor() {
    this.apiClient = useFrontendAxiosClient;
  }

  /**
   * Get all lawyers
   */
  async getAllLawyers(): Promise<Lawyer[]> {
    const response = await this.apiClient.get<Lawyer[]>("/lawyers/all");
    return response.data;
  }

  /**
   * Register a new lawyer
   */
  async register(registrationData: any): Promise<any> {
    const response = await this.apiClient.post("/lawyers/register", registrationData);
    return response.data;
  }
}
