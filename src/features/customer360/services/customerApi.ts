import { AxiosResponse, AxiosError } from 'axios';
import { axiosInstance } from '../../../services/axiosInstance';
import { CustomerData, ServiceRequest, LockerDetails, TravelCard } from '../../../types/customer';

const mockCustomerData: CustomerData = {
  accountNumber: '6246382536272',
  customerName: 'Aman Kumar',
  status: 'Active',
  lastSeen: '19-Jun-2026',
};

const mockServiceRequests: ServiceRequest[] = [];
const mockLockerDetails: LockerDetails[] = [];
const mockTravelCards: TravelCard[] = [];

const customerApi = {
  searchCustomer: async (accountNumber: string) => {
    try {
      const response: AxiosResponse<CustomerData> = await axiosInstance.get(`/customers/search`, {
        params: { accountNumber },
        timeout: 8000,
      });
      return response.data;
    } catch (error) {
      if ((error as AxiosError)?.code === 'ERR_NAME_NOT_RESOLVED' || (error as AxiosError)?.response?.status === 404) {
        console.warn('Customer search API unavailable, using mock data');
      }
      return { ...mockCustomerData, accountNumber };
    }
  },
  getCustomerDetails: async (accountNumber: string) => {
    try {
      const response: AxiosResponse<CustomerData> = await axiosInstance.get(`/customers/${accountNumber}/details`, {
        timeout: 8000,
      });
      return response.data;
    } catch (error) {
      console.warn('Customer details API unavailable, using mock data');
      return { ...mockCustomerData, accountNumber };
    }
  },
  getServiceRequests: async (customerId: string) => {
    try {
      const response: AxiosResponse<ServiceRequest[]> = await axiosInstance.get(`/customers/${customerId}/service-requests`, {
        timeout: 8000,
      });
      return response.data;
    } catch (error) {
      console.warn('Service requests API unavailable, using mock data');
      return mockServiceRequests;
    }
  },
  getLockerDetails: async (customerId: string) => {
    try {
      const response: AxiosResponse<LockerDetails[]> = await axiosInstance.get(`/customers/${customerId}/lockers`, {
        timeout: 8000,
      });
      return response.data;
    } catch (error) {
      console.warn('Locker details API unavailable, using mock data');
      return mockLockerDetails;
    }
  },
  getTravelCards: async (customerId: string) => {
    try {
      const response: AxiosResponse<TravelCard[]> = await axiosInstance.get(`/customers/${customerId}/travel-cards`, {
        timeout: 8000,
      });
      return response.data;
    } catch (error) {
      console.warn('Travel cards API unavailable, using mock data');
      return mockTravelCards;
    }
  },
};

export const { searchCustomer, getCustomerDetails, getServiceRequests, getLockerDetails, getTravelCards } = customerApi;
