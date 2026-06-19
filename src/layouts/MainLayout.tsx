import { ReactNode } from 'react';
import { Box } from '@mui/material';

interface MainLayoutProps {
  children: ReactNode;
}

export const MainLayout = ({ children }: MainLayoutProps) => (
  <Box sx={{ minHeight: '100vh', bgcolor: 'background.default', pb: 4 }}>
    {children}
  </Box>
);
