import { createSlice, PayloadAction, createAsyncThunk } from '@reduxjs/toolkit';
import { searchCustomer as fetchCustomer } from '../services/customerApi';
import { CustomerData } from '../../../types/customer';

interface CustomerState {
  accountNumber: string;
  loading: boolean;
  customerData: CustomerData | null;
  error: string | null;
  token?: string | null;
}

const initialState: CustomerState = {
  accountNumber: '',
  loading: false,
  customerData: null,
  error: null,
  token: null,
};

export const searchCustomer = createAsyncThunk(
  'customer/searchCustomer',
  async (accountNumber: string, { rejectWithValue }) => {
    try {
      const response = await fetchCustomer(accountNumber);
      return response;
    } catch (error) {
      return rejectWithValue('Unable to fetch customer details at this time.');
    }
  }
);

const customerSlice = createSlice({
  name: 'customer',
  initialState,
  reducers: {
    setAccountNumber(state, action: PayloadAction<string>) {
      state.accountNumber = action.payload;
    },
    resetCustomer(state) {
      state.accountNumber = '';
      state.customerData = null;
      state.error = null;
    },
    setToken(state, action: PayloadAction<string | null>) {
      state.token = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(searchCustomer.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(searchCustomer.fulfilled, (state, action: PayloadAction<CustomerData>) => {
        state.loading = false;
        state.customerData = action.payload;
      })
      .addCase(searchCustomer.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { setAccountNumber, resetCustomer, setToken } = customerSlice.actions;
export default customerSlice.reducer;
