import { Button, ButtonProps } from '@mui/material';
import { forwardRef } from 'react';

interface CustomButtonProps extends ButtonProps {
  loading?: boolean;
}

export const CustomButton = forwardRef<HTMLButtonElement, CustomButtonProps>(
  ({ loading, children, ...props }, ref) => (
    <Button ref={ref} {...props}>
      {children}
    </Button>
  )
);

CustomButton.displayName = 'CustomButton';
