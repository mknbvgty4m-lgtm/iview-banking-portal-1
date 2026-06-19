import { Box, Typography } from '@mui/material';
import SearchOutlinedIcon from '@mui/icons-material/SearchOutlined';

interface EmptyStateProps {
  title: string;
  description: string;
}

export const EmptyState = ({ title, description }: EmptyStateProps) => (
  <Box
    sx={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      py: 8,
      textAlign: 'center',
      color: 'text.secondary',
    }}
  >
    <Box
      sx={{
        width: 96,
        height: 96,
        borderRadius: '50%',
        bgcolor: 'secondary.light',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        mb: 3,
      }}
    >
      <SearchOutlinedIcon sx={{ fontSize: 36, color: 'secondary.main' }} />
    </Box>
    <Typography variant="h6" sx={{ mb: 1, color: 'text.primary' }}>
      {title}
    </Typography>
    <Typography variant="body2">{description}</Typography>
  </Box>
);
