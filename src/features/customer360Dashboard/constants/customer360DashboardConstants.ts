import { GridColDef } from '@mui/x-data-grid';

export const WORKSPACE_DEFAULT_TAB = '625362537162';

export const MAIN_NAV_TABS = [
  'customer-details',
  'pre-filled-forms',
  'general-info-quick-links',
  'update-demographics',
  'statement-centre',
  'digital-guide',
  'debit-card',
];

export const MAIN_NAV_TAB_LABELS: Record<string, string> = {
  'customer-details': 'Customer Details',
  'pre-filled-forms': 'Pre-filled forms',
  'general-info-quick-links': 'General Info & Quick links',
  'update-demographics': 'Update Demographics',
  'statement-centre': 'Statement Centre',
  'digital-guide': 'Digital Guide',
  'debit-card': 'Debit Card',
};

export const CUSTOMER_SUMMARY_DEFAULT = {
  customerName: 'Aman Kumar',
  accountNumber: '6246382536272',
  accountType: 'Savings Account',
  customerSegment: 'Privilege Banking',
  serviceSegment: 'Titanium Standard',
  kycStatus: 'View',
  status: 'Active',
};

export const DEMOGRAPHICS_DEFAULT = {
  address: '104, Alora, Hiranandani Powai, Eastern Express Highway, Mumbai, Maharashtra, 400001',
  mobile: '+91-9867542671',
  accountType: 'Savings Account',
  relationshipManager: 'Ajay Shankar Jha',
  statusCode: '3STF',
  nriFlag: 'No',
  seniorCitizen: 'No',
};

export const CUSTOMER_SERVICE_DEFAULT = {
  pendingSR: 2,
  engagementNudges: 1,
  reKycOverdue: 'No',
  priorityCategory: 'Other',
};

export const PROFILER_DEFAULT = {
  occupation: 'Salaried - Private Limited',
  sourceOfIncome: 'Salary',
  education: 'Graduate',
  grossIncome: '5 Lac to 10 Lac',
};

export const LINKED_RELATIONSHIPS_DEFAULT = [
  {
    id: '1',
    relationshipType: 'Joint Holder',
    customerName: 'Riya Kumar',
    accountNumber: '6234536271827',
    status: 'Active',
  },
];

export const LINKED_RELATIONSHIPS_COLUMNS: GridColDef[] = [
  { field: 'relationshipType', headerName: 'Relationship Type', flex: 1, sortable: true },
  { field: 'customerName', headerName: 'Customer Name', flex: 1, sortable: true },
  { field: 'accountNumber', headerName: 'Account Number', flex: 1, sortable: true },
  { field: 'status', headerName: 'Status', flex: 1, sortable: true },
];

export const WORKSPACE_ACTION_TABS = {
  add: '+',
  close: '×',
};
