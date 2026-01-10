import { signOut } from 'next-auth/react';

import axios, {
  AxiosError,
  AxiosInstance,
  AxiosRequestConfig,
  AxiosResponse,
} from 'axios';
import Cookies from 'js-cookie';
import { toast } from 'sonner';

export class ApiClient {
  public static instance: ApiClient;
  private axiosInstance: AxiosInstance;

  private constructor(baseURL: string, serverSideRequest = false) {
    this.axiosInstance = axios.create({
      withCredentials: true,
      baseURL,
      // headers: {
      //   'Content-Type': 'application/json',
      // },
    });

    this.axiosInstance.interceptors.request.use(
      (config) => {
        if (!serverSideRequest) {
          const token = localStorage.getItem('token');
          if (token) {
            config.headers['Authorization'] = `Bearer ${token}`;
          }
        }
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    this.axiosInstance.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.code === 'ECONNREFUSED') {
          // Handle connection refused error here
          if (!serverSideRequest) {
            toast.error('Connection refused. Please try again later.');
          }
        } else if (error.code === 'ECONNABORTED') {
          // Handle timeout error here
          if (!serverSideRequest) {
            toast.error('Connection timeout. Please try again later.');
          }
        } else if (error.code === 'ERR_NETWORK') {
          // Handle network error here
          if (!serverSideRequest) {
            toast.error('Network error. Please try again later.');
          }
        } else if (error.response && error.response.status === 500) {
          // Handle server errors here
          if (!serverSideRequest) {
            toast.error('Internal server error. Please try again later.');
          }
        } else if (error.response && error.response.status === 401) {
          // Handle response errors here (e.g., redirect to login on 401)

          if (!serverSideRequest) {
            const allCookies = Cookies.get();

            // Loop through each cookie and remove it
            Object.keys(allCookies).forEach((cookieName) => {
              Cookies.remove(cookieName);
            });

            signOut({ redirect: false });
            if (window) {
              window.location.href = '/';
            }
          }
        }
        return Promise.reject(error);
      }
    );
  }

  public static getInstance(
    baseURL: string,
    serverSideRequest?: boolean
  ): ApiClient {
    if (!ApiClient.instance && !serverSideRequest) {
      ApiClient.instance = new ApiClient(baseURL, serverSideRequest);
    }
    return ApiClient.instance;
  }

  public async get<T = any>(
    url: string,
    config?: AxiosRequestConfig
  ): Promise<AxiosResponse<T>> {
    return this.axiosInstance.get<T>(url, config);
  }

  public async post<T = any>(
    url: string,
    data?: any,
    config?: AxiosRequestConfig
  ): Promise<AxiosResponse<T>> {
    return this.axiosInstance.post<T>(url, data, config);
  }

  public async put<T = any>(
    url: string,
    data?: any,
    config?: AxiosRequestConfig
  ): Promise<AxiosResponse<T>> {
    return this.axiosInstance.put<T>(url, data, config);
  }

  public async patch<T = any>(
    url: string,
    data?: any,
    config?: AxiosRequestConfig
  ): Promise<AxiosResponse<T>> {
    return this.axiosInstance.patch<T>(url, data, config);
  }

  public async delete<T = any>(
    url: string,
    config?: AxiosRequestConfig
  ): Promise<AxiosResponse<T>> {
    return this.axiosInstance.delete<T>(url, config);
  }
}

const BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? '';
export const useFrontendAxiosClient = ApiClient.getInstance(BASE_URL, false);
