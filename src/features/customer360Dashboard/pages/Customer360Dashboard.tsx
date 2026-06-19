import { useMemo, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import {
  Box,
  Button,
  Grid,
  IconButton,
  Paper,
  Stack,
  Tab,
  Tabs,
  Typography,
  useTheme,
  Alert,
} from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import CloseIcon from '@mui/icons-material/Close';
import HeaderBar from '../../../components/common/HeaderBar';
import { CustomButton } from '../../../components/common/CustomButton';
import { CustomInput } from '../../../components/common/CustomInput';
import { PageContainer } from '../../../components/common/PageContainer';
import {
  addWorkspaceTab,
  closeWorkspaceTab,
  searchCustomer360,
  setActiveTab,
} from '../slice/customer360DashboardSlice';
import { RootState, AppDispatch } from '../../../app/store';
import { customerSearchSchema } from '../../../utils/validation';
import {
  CUSTOMER_SUMMARY_DEFAULT,
  DEMOGRAPHICS_DEFAULT,
  CUSTOMER_SERVICE_DEFAULT,
  PROFILER_DEFAULT,
  LINKED_RELATIONSHIPS_COLUMNS,
  LINKED_RELATIONSHIPS_DEFAULT,
  MAIN_NAV_TAB_LABELS,
  MAIN_NAV_TABS,
  WORKSPACE_DEFAULT_TAB,
  WORKSPACE_ACTION_TABS,
} from '../constants/customer360DashboardConstants';

interface CustomerSearchForm {
  accountNumber: string;
}

const workspaceTabs = [WORKSPACE_DEFAULT_TAB];

const Customer360Dashboard = () => {
  const theme = useTheme();
  const dispatch = useDispatch<AppDispatch>();
  const {
    customerSummary,
    demographics,
    customerService,
    profiler,
    linkedRelationships,
    activeTab,
    tabs,
    loading,
    error,
  } = useSelector((state: RootState) => state.customer360Dashboard);

  const {
    control,
    handleSubmit,
    watch,
    formState: { errors, isValid },
  } = useForm<CustomerSearchForm>({
    mode: 'onChange',
    resolver: yupResolver(customerSearchSchema),
    defaultValues: { accountNumber: '' },
  });

  const watchedAccountNumber = watch('accountNumber');

  const handleSearch = useCallback(
    (data: CustomerSearchForm) => {
      dispatch(searchCustomer360(data.accountNumber));
    },
    [dispatch]
  );

  const handleAddTab = useCallback(() => {
    const nextTab = `625362537162`;
    dispatch(addWorkspaceTab(nextTab));
  }, [dispatch]);

  const handleCloseTab = useCallback(
    (tabId: string) => {
      dispatch(closeWorkspaceTab(tabId));
    },
    [dispatch]
  );

  const handleChangeTab = useCallback(
    (_event: React.SyntheticEvent, value: string) => {
      dispatch(setActiveTab(value));
    },
    [dispatch]
  );

  const linkedRelationshipColumns = useMemo(() => LINKED_RELATIONSHIPS_COLUMNS, []);

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <HeaderBar
        title="View 360"
        notificationCount={5}
        userName="Aditya Sharma"
        employeeId="90092345"
        lastLogin="11-Jun-2026, 11:08 AM"
      />

      <PageContainer>
        <Stack spacing={3}>
          <Stack direction={{ xs: 'column', md: 'row' }} justifyContent="space-between" alignItems="center" spacing={2}>
            <Stack direction="row" alignItems="center" spacing={1} flexWrap="wrap">
              {tabs.map((tab) => (
                <Box
                  key={tab}
                  sx={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    px: 2,
                    py: 1,
                    borderRadius: 2,
                    bgcolor: tab === activeTab ? 'primary.main' : 'grey.100',
                    color: tab === activeTab ? 'common.white' : 'text.secondary',
                    minWidth: 160,
                  }}
                >
                  <Typography variant="button" sx={{ textTransform: 'none', fontWeight: 700 }}>
                    {tab}
                  </Typography>
                  <Button
                    size="small"
                    onClick={() => handleCloseTab(tab)}
                    sx={{ color: 'common.white', minWidth: 0, ml: 1, p: 0 }}
                  >
                    {WORKSPACE_ACTION_TABS.close}
                  </Button>
                </Box>
              ))}
              <IconButton aria-label="add tab" onClick={handleAddTab} sx={{ color: 'primary.main' }}>
                <AddCircleOutlineIcon />
              </IconButton>
            </Stack>
          </Stack>

          <Paper sx={{ p: 3, borderRadius: 3, bgcolor: 'background.paper' }}>
            <Stack 
              component="form" 
              id="customer-search-form"
              onSubmit={handleSubmit(handleSearch)}
              direction={{ xs: 'column', md: 'row' }} 
              spacing={2} 
              alignItems={{ xs: 'stretch', md: 'flex-end' }} 
              justifyContent="space-between"
            >
              <Box sx={{ width: '100%', maxWidth: 420 }}>
                <Controller
                  name="accountNumber"
                  control={control}
                  render={({ field }) => (
                    <CustomInput
                      {...field}
                      placeholder="Enter Account No."
                      errorMessage={errors.accountNumber?.message}
                      inputProps={{ inputMode: 'numeric', pattern: '[0-9]*', maxLength: 16 }}
                    />
                  )}
                />
              </Box>

              <Stack direction="row" spacing={1} flexWrap="wrap">
                <CustomButton
                  type="submit"
                  variant="contained"
                  disabled={!isValid || !watchedAccountNumber || loading}
                  sx={{ minWidth: 120 }}
                >
                  {loading ? 'Searching...' : 'Search'}
                </CustomButton>
                <CustomButton variant="outlined" sx={{ minWidth: 140 }}>
                  Advanced Search
                </CustomButton>
              </Stack>
            </Stack>
          </Paper>

          {error ? (
            <Alert severity="error">{error}</Alert>
          ) : null}

          <Paper sx={{ p: 3, borderRadius: 3, bgcolor: 'background.paper' }}>
            <Stack spacing={2}>
              <Typography variant="h6" sx={{ fontWeight: 700 }}>
                Search Result Summary
              </Typography>
              <Grid container spacing={2}>
                {Object.entries(customerSummary).map(([key, value]) => (
                  <Grid item xs={12} sm={6} md={4} key={key}>
                    <Paper sx={{ p: 2, borderRadius: 2, bgcolor: theme.palette.grey[50] }}>
                      <Typography variant="caption" color="text.secondary" sx={{ textTransform: 'capitalize' }}>
                        {key.replace(/([A-Z])/g, ' $1')}
                      </Typography>
                      <Typography variant="body1" sx={{ fontWeight: 700, mt: 0.5 }}>
                        {value}
                      </Typography>
                    </Paper>
                  </Grid>
                ))}
              </Grid>
            </Stack>
          </Paper>

          <Paper sx={{ p: 3, borderRadius: 3, bgcolor: 'background.paper' }}>
            <Tabs
              value={activeTab}
              onChange={handleChangeTab}
              variant="scrollable"
              scrollButtons="auto"
              sx={{ borderBottom: 1, borderColor: 'divider' }}
              TabIndicatorProps={{ sx: { borderBottom: '2px solid #f97316' } }}
            >
              {MAIN_NAV_TABS.map((tabId) => (
                <Tab
                  key={tabId}
                  value={tabId}
                  label={MAIN_NAV_TAB_LABELS[tabId]}
                  sx={{
                    textTransform: 'none',
                    fontWeight: 700,
                    color: activeTab === tabId ? '#f97316' : 'text.secondary',
                    borderBottom: activeTab === tabId ? '2px solid #f97316' : '2px solid transparent',
                  }}
                />
              ))}
            </Tabs>
          </Paper>

          <Grid container spacing={2}>
            <Grid item xs={12} md={4}>
              <Paper sx={{ p: 3, borderRadius: 3, bgcolor: 'background.paper' }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 2 }}>
                  Customer Demographics
                </Typography>
                <Stack spacing={1}>
                  {Object.entries(demographics).map(([label, value]) => (
                    <Box key={label}>
                      <Typography variant="caption" color="text.secondary" sx={{ textTransform: 'capitalize' }}>
                        {label.replace(/([A-Z])/g, ' $1')}
                      </Typography>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {value}
                      </Typography>
                    </Box>
                  ))}
                </Stack>
                <Stack direction="row" spacing={1} flexWrap="wrap" sx={{ mt: 2 }}>
                  <CustomButton variant="outlined" size="small">
                    Demog and Contact Details
                  </CustomButton>
                  <CustomButton variant="outlined" size="small">
                    Joint / Related Party Details
                  </CustomButton>
                  <CustomButton variant="outlined" size="small">
                    Account Information
                  </CustomButton>
                </Stack>
              </Paper>
            </Grid>

            <Grid item xs={12} md={4}>
              <Paper sx={{ p: 3, borderRadius: 3, bgcolor: 'background.paper' }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 2 }}>
                  Customer Service
                </Typography>
                <Stack spacing={1}>
                  <Typography>
                    Pending SR: <strong>{customerService.pendingSR}</strong>
                  </Typography>
                  <Typography>
                    Engagement Nudges: <strong>{customerService.engagementNudges}</strong>
                  </Typography>
                  <Typography>
                    Re-KYC Overdue: <strong>{customerService.reKycOverdue}</strong>
                  </Typography>
                  <Typography>
                    Priority Category: <strong>{customerService.priorityCategory}</strong>
                  </Typography>
                </Stack>
                <Stack direction="row" spacing={1} flexWrap="wrap" sx={{ mt: 2 }}>
                  <CustomButton variant="contained" size="small">
                    Track SR
                  </CustomButton>
                  <CustomButton variant="outlined" size="small">
                    Update KYC
                  </CustomButton>
                  <CustomButton variant="outlined" size="small">
                    Service 360
                  </CustomButton>
                  <CustomButton variant="outlined" size="small">
                    Freeze / Lien
                  </CustomButton>
                  <CustomButton variant="outlined" size="small">
                    Nomination @360
                  </CustomButton>
                  <CustomButton variant="outlined" size="small">
                    One Click Blocking
                  </CustomButton>
                </Stack>
              </Paper>
            </Grid>

            <Grid item xs={12} md={4}>
              <Paper sx={{ p: 3, borderRadius: 3, bgcolor: 'background.paper' }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 2 }}>
                  Customer Profitability and Wallet Share
                </Typography>
                <Stack spacing={2}>
                  <Paper sx={{ p: 2, borderRadius: 2, bgcolor: theme.palette.grey[50] }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>
                      Customer 360
                    </Typography>
                    <Typography variant="body2">Summary view and profitability analytics.</Typography>
                  </Paper>
                  <Paper sx={{ p: 2, borderRadius: 2, bgcolor: theme.palette.grey[50] }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>
                      Next Best Products / Offers
                    </Typography>
                    <Typography variant="body2">Recommended cross-sell and upsell opportunities.</Typography>
                  </Paper>
                </Stack>
                <Stack direction="row" spacing={1} flexWrap="wrap" sx={{ mt: 2 }}>
                  <CustomButton variant="contained" size="small">
                    C360 Relationship View
                  </CustomButton>
                  <CustomButton variant="outlined" size="small">
                    Credit Customer Insight Report
                  </CustomButton>
                  <CustomButton variant="outlined" size="small">
                    Quality Sourcing Tool
                  </CustomButton>
                  <CustomButton variant="outlined" size="small">
                    CPMR
                  </CustomButton>
                </Stack>
              </Paper>
            </Grid>

            <Grid item xs={12} md={4}>
              <Paper sx={{ p: 3, borderRadius: 3, bgcolor: 'background.paper' }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 2 }}>
                  Customer Profiler Details
                </Typography>
                <Stack spacing={1}>
                  {Object.entries(profiler).map(([label, value]) => (
                    <Box key={label}>
                      <Typography variant="caption" color="text.secondary" sx={{ textTransform: 'capitalize' }}>
                        {label.replace(/([A-Z])/g, ' $1')}
                      </Typography>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {value}
                      </Typography>
                    </Box>
                  ))}
                </Stack>
              </Paper>
            </Grid>

            <Grid item xs={12}>
              <Paper sx={{ p: 3, borderRadius: 3, bgcolor: 'background.paper' }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 2 }}>
                  Linked Relationships
                </Typography>
                <Box sx={{ height: 360, width: '100%' }}>
                  <DataGrid
                    rows={linkedRelationships}
                    columns={linkedRelationshipColumns}
                    pageSizeOptions={[5, 10]}
                    initialState={{ pagination: { paginationModel: { pageSize: 5, page: 0 } } }}
                    disableRowSelectionOnClick
                    sx={{ borderRadius: 3, '& .MuiDataGrid-cell': { borderBottom: 'none' } }}
                  />
                </Box>
              </Paper>
            </Grid>
          </Grid>
        </Stack>
      </PageContainer>
    </Box>
  );
};

export default Customer360Dashboard;
