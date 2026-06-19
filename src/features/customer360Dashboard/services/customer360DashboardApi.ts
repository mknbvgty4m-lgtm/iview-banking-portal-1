import { AxiosResponse } from 'axios';
import { axiosInstance } from '../../../services/axiosInstance';
import {
  CUSTOMER_SUMMARY_DEFAULT,
  DEMOGRAPHICS_DEFAULT,
  CUSTOMER_SERVICE_DEFAULT,
  PROFILER_DEFAULT,
  LINKED_RELATIONSHIPS_DEFAULT,
} from '../constants/customer360DashboardConstants';
import type {
  CustomerSummary,
  DemographicsState,
  CustomerServiceState,
  ProfilerState,
  LinkedRelationship,
} from '../slice/customer360DashboardSlice';

export interface Customer360DashboardSearchResponse {
  customerSummary: CustomerSummary;
  demographics: DemographicsState;
  customerService: CustomerServiceState;
  profiler: ProfilerState;
  linkedRelationships: LinkedRelationship[];
}

const getMockData = (): Customer360DashboardSearchResponse => ({
  customerSummary: CUSTOMER_SUMMARY_DEFAULT,
  demographics: DEMOGRAPHICS_DEFAULT,
  customerService: CUSTOMER_SERVICE_DEFAULT,
  profiler: PROFILER_DEFAULT,
  linkedRelationships: LINKED_RELATIONSHIPS_DEFAULT,
});

export const customer360DashboardApi = {
  searchCustomer360: async (accountNumber: string): Promise<Customer360DashboardSearchResponse> => {
    try {
      // Try to fetch from real API endpoint
      const response: AxiosResponse<Customer360DashboardSearchResponse> = await axiosInstance.get(
        `/customers/${accountNumber}/customer360-dashboard`,
        { timeout: 8000 }
      );
      return response.data;
    } catch (error) {
      console.warn('Real API unavailable, using mock data for account:', accountNumber, error);
      // Fallback to mock data with simulated delay
      return new Promise((resolve) => {
        window.setTimeout(() => resolve(getMockData()), 500);
      });
    }
  },
};
