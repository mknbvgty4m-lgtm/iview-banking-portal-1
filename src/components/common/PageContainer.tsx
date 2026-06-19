import { ReactNode } from 'react';
import { Box, Paper } from '@mui/material';

interface PageContainerProps {
  children: ReactNode;
}

export const PageContainer = ({ children }: PageContainerProps) => (
  <Paper
    elevation={3}
    sx={{
      p: 3,
      borderRadius: 3,
      boxShadow: '0px 4px 16px rgba(0,0,0,0.08)',
      bgcolor: 'background.paper',
      width: '100%',
      overflow: 'hidden',
    }}
  >
    {children}
  </Paper>
);
