import { createSlice, PayloadAction, createAsyncThunk } from '@reduxjs/toolkit';
import { customer360DashboardApi } from '../services/customer360DashboardApi';

export interface CustomerSummary {
  customerName: string;
  accountNumber: string;
  accountType: string;
  customerSegment: string;
  serviceSegment: string;
  kycStatus: string;
  status: string;
}

export interface DemographicsState {
  address: string;
  mobile: string;
  accountType: string;
  relationshipManager: string;
  statusCode: string;
  nriFlag: string;
  seniorCitizen: string;
}

export interface CustomerServiceState {
  pendingSR: number;
  engagementNudges: number;
  reKycOverdue: string;
  priorityCategory: string;
}

export interface ProfilerState {
  occupation: string;
  sourceOfIncome: string;
  education: string;
  grossIncome: string;
}

export interface LinkedRelationship {
  id: string;
  relationshipType: string;
  customerName: string;
  accountNumber: string;
  status: string;
}

export interface Customer360DashboardState {
  customerSummary: CustomerSummary;
  demographics: DemographicsState;
  customerService: CustomerServiceState;
  profiler: ProfilerState;
  linkedRelationships: LinkedRelationship[];
  activeTab: string;
  tabs: string[];
  loading: boolean;
  error: string | null;
}

export const searchCustomer360 = createAsyncThunk(
  'customer360Dashboard/searchCustomer360',
  async (accountNumber: string, { rejectWithValue }) => {
    try {
      return await customer360DashboardApi.searchCustomer360(accountNumber);
    } catch (error) {
      return rejectWithValue('Search failed. Please try again.');
    }
  }
);

const initialState: Customer360DashboardState = {
  customerSummary: {
    customerName: 'Aman Kumar',
    accountNumber: '6246382536272',
    accountType: 'Savings Account',
    customerSegment: 'Privilege Banking',
    serviceSegment: 'Titanium Standard',
    kycStatus: 'View',
    status: 'Active',
  },
  demographics: {
    address: '104, Alora, Hiranandani Powai, Eastern Express Highway, Mumbai, Maharashtra, 400001',
    mobile: '+91-9867542671',
    accountType: 'Savings Account',
    relationshipManager: 'Ajay Shankar Jha',
    statusCode: '3STF',
    nriFlag: 'No',
    seniorCitizen: 'No',
  },
  customerService: {
    pendingSR: 2,
    engagementNudges: 1,
    reKycOverdue: 'No',
    priorityCategory: 'Other',
  },
  profiler: {
    occupation: 'Salaried - Private Limited',
    sourceOfIncome: 'Salary',
    education: 'Graduate',
    grossIncome: '5 Lac to 10 Lac',
  },
  linkedRelationships: [
    {
      id: '1',
      relationshipType: 'Joint Holder',
      customerName: 'Riya Kumar',
      accountNumber: '6234536271827',
      status: 'Active',
    },
  ],
  activeTab: '625362537162',
  tabs: ['625362537162'],
  loading: false,
  error: null,
};

const customer360DashboardSlice = createSlice({
  name: 'customer360Dashboard',
  initialState,
  reducers: {
    setCustomerSummary(state, action: PayloadAction<CustomerSummary>) {
      state.customerSummary = action.payload;
    },
    setDemographics(state, action: PayloadAction<DemographicsState>) {
      state.demographics = action.payload;
    },
    setCustomerService(state, action: PayloadAction<CustomerServiceState>) {
      state.customerService = action.payload;
    },
    setProfiler(state, action: PayloadAction<ProfilerState>) {
      state.profiler = action.payload;
    },
    setLinkedRelationships(state, action: PayloadAction<LinkedRelationship[]>) {
      state.linkedRelationships = action.payload;
    },
    addWorkspaceTab(state, action: PayloadAction<string>) {
      if (!state.tabs.includes(action.payload)) {
        state.tabs.push(action.payload);
      }
      state.activeTab = action.payload;
    },
    closeWorkspaceTab(state, action: PayloadAction<string>) {
      const tabId = action.payload;
      state.tabs = state.tabs.filter((tab) => tab !== tabId);
      if (state.activeTab === tabId) {
        state.activeTab = state.tabs.length > 0 ? state.tabs[state.tabs.length - 1] : '';
      }
    },
    setActiveTab(state, action: PayloadAction<string>) {
      state.activeTab = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(searchCustomer360.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(searchCustomer360.fulfilled, (state, action) => {
        state.loading = false;
        state.customerSummary = action.payload.customerSummary;
        state.demographics = action.payload.demographics;
        state.customerService = action.payload.customerService;
        state.profiler = action.payload.profiler;
        state.linkedRelationships = action.payload.linkedRelationships;
      })
      .addCase(searchCustomer360.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const {
  setCustomerSummary,
  setDemographics,
  setCustomerService,
  setProfiler,
  setLinkedRelationships,
  addWorkspaceTab,
  closeWorkspaceTab,
  setActiveTab,
} = customer360DashboardSlice.actions;

export default customer360DashboardSlice.reducer;
