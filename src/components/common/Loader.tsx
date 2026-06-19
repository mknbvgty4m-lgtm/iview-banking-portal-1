import { Box, CircularProgress } from '@mui/material';

interface LoaderProps {
  fullScreen?: boolean;
}

export const Loader = ({ fullScreen = false }: LoaderProps) => {
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: fullScreen ? '100vh' : '120px',
        width: '100%',
      }}
    >
      <CircularProgress color="primary" />
    </Box>
  );
};
