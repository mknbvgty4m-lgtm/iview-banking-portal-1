import { useMemo, useState, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { Box, Typography, IconButton, Stack } from '@mui/material';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import CloseIcon from '@mui/icons-material/Close';
import { CustomerTabs } from '../../../components/common/CustomerTabs';
import { CustomButton } from '../../../components/common/CustomButton';
import { CustomInput } from '../../../components/common/CustomInput';
import { EmptyState } from '../../../components/common/EmptyState';
import HeaderBar from '../../../components/common/HeaderBar';
import { PageContainer } from '../../../components/common/PageContainer';
import { searchCustomer, setAccountNumber } from '../slice/customerSlice';
import { customerSearchSchema } from '../../../utils/validation';
import { RootState, AppDispatch } from '../../../app/store';

interface CustomerSearchForm {
  accountNumber: string;
}

const tabs = [
  { value: 'customer-details', label: 'Customer Details' },
  { value: 'general-info', label: 'General Info & Quick Links' },
  { value: 'service-requests', label: 'Service Requests' },
  { value: 'locker-details', label: 'Locker Details' },
  { value: 'travel-card', label: 'Travel Card' },
];

const topTabs = ['Customer Search'];

const mockUser = {
  name: 'Amit Mehra',
  employeeId: 'EMP-4578',
  lastLogin: '12 Jun 2026, 09:42 AM',
};

export default function Customer360Page() {
  const dispatch = useDispatch<AppDispatch>();
  const { accountNumber, customerData, loading } = useSelector((state: RootState) => state.customer);
  const [activeTab, setActiveTab] = useState('customer-details');
  const [activeTopTab, setActiveTopTab] = useState('Customer Search');

  const {
    control,
    handleSubmit,
    watch,
    formState: { errors, isValid },
  } = useForm<CustomerSearchForm>({
    mode: 'onChange',
    resolver: yupResolver(customerSearchSchema),
    defaultValues: {
      accountNumber: accountNumber || '',
    },
  });

  const watchedAccountNumber = watch('accountNumber');

  const onSubmit = useCallback(
    (data: CustomerSearchForm) => {
      dispatch(setAccountNumber(data.accountNumber));
      dispatch(searchCustomer(data.accountNumber));
    },
    [dispatch]
  );

  const customerDetails = useMemo(
    () => customerData ?? null,
    [customerData]
  );

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default', p: { xs: 2, md: 4 } }}>
      <HeaderBar
        title="View 360"
        notificationCount={5}
        userName={mockUser.name}
        employeeId={mockUser.employeeId}
        lastLogin={mockUser.lastLogin}
      />

      <PageContainer>
        <Stack spacing={3}>
          <Stack direction="row" alignItems="center" justifyContent="space-between" flexWrap="wrap" gap={1}>
            <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap">
              {topTabs.map((tab) => (
                <Box
                  key={tab}
                  sx={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    px: 2,
                    py: 1,
                    borderRadius: 2,
                    bgcolor: tab === activeTopTab ? 'primary.main' : 'grey.100',
                    color: tab === activeTopTab ? 'common.white' : 'text.secondary',
                    minWidth: 160,
                  }}
                >
                  <Typography variant="button" sx={{ textTransform: 'none', fontWeight: 700 }}>
                    {tab}
                  </Typography>
                  {tab === activeTopTab && (
                    <IconButton
                      size="small"
                      onClick={() => setActiveTopTab('')}
                      aria-label="close tab"
                      sx={{ color: 'common.white', ml: 1 }}
                    >
                      <CloseIcon fontSize="small" />
                    </IconButton>
                  )}
                </Box>
              ))}
              <IconButton aria-label="add tab" onClick={() => setActiveTopTab('Customer Search')} sx={{ color: 'primary.main' }}>
                <AddCircleOutlineIcon />
              </IconButton>
            </Stack>
          </Stack>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
            <Box component="form" id="customer-search-form" onSubmit={handleSubmit(onSubmit)} sx={{ minWidth: 280 }}>
              <Controller
                name="accountNumber"
                control={control}
                render={({ field }) => (
                  <CustomInput
                    {...field}
                    label=""
                    placeholder="Enter Account No."
                    inputProps={{ inputMode: 'numeric', pattern: '[0-9]*', maxLength: 16 }}
                    errorMessage={errors.accountNumber?.message}
                    aria-label="account number"
                    sx={{ width: 280, '& .MuiInputBase-root': { height: 48, borderRadius: 10 } }}
                    required
                  />
                )}
              />
            </Box>
            <Stack direction="row" spacing={1} alignItems="center">
              <CustomButton
                type="submit"
                form="customer-search-form"
                variant="contained"
                disabled={!isValid || !watchedAccountNumber}
                sx={{
                  bgcolor: isValid ? 'primary.main' : 'grey.300',
                  color: 'common.white',
                  minWidth: 120,
                  height: 40,
                }}
              >
                Search
              </CustomButton>
              <CustomButton
                variant="outlined"
                sx={{
                  borderColor: 'primary.main',
                  color: 'primary.main',
                  minWidth: 140,
                  height: 40,
                }}
              >
                Advanced Search
              </CustomButton>
            </Stack>
          </Box>

          <CustomerTabs
            value={activeTab}
            options={tabs}
            onChange={(_, newValue) => setActiveTab(newValue)}
          />

          {customerDetails ? (
            <Box sx={{ p: 2 }}>
              <Typography variant="subtitle1" sx={{ mb: 1 }}>
                Search results for {customerDetails.accountNumber}
              </Typography>
            </Box>
          ) : (
            <EmptyState
              title="Search for a customer to get started"
              description="Search using CASA, Credit Card or Loan Account No to view customer details, service requests and recommended offers."
            />
          )}
        </Stack>
      </PageContainer>
    </Box>
  );
}
