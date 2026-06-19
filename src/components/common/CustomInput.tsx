import { TextField, TextFieldProps } from '@mui/material';
import { forwardRef } from 'react';

export interface CustomInputProps extends Omit<TextFieldProps, 'error'> {
  errorMessage?: string;
}

export const CustomInput = forwardRef<HTMLInputElement, CustomInputProps>(
  ({ errorMessage, InputProps, ...props }, ref) => (
    <TextField
      inputRef={ref}
      fullWidth
      variant="outlined"
      size="medium"
      error={Boolean(errorMessage)}
      helperText={errorMessage}
      InputProps={{
        autoComplete: 'off',
        sx: { borderRadius: 2 },
        ...InputProps,
      }}
      {...props}
    />
  )
);

CustomInput.displayName = 'CustomInput';
