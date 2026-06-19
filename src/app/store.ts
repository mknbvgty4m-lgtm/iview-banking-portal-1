import { configureStore } from '@reduxjs/toolkit';
import customerReducer from '../features/customer360/slice/customerSlice';
import customer360DashboardReducer from '../features/customer360Dashboard/slice/customer360DashboardSlice';

export const store = configureStore({
  reducer: {
    customer: customerReducer,
    customer360Dashboard: customer360DashboardReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({ serializableCheck: false }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
