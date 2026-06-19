import * as yup from 'yup';

export const customerSearchSchema = yup.object({
  accountNumber: yup
    .string()
    .required('Account number is required')
    .matches(/^[0-9]+$/, 'Account number must contain only digits')
    .min(8, 'Account number must be at least 8 digits')
    .max(16, 'Account number must be at most 16 digits'),
});
