import { useCallback, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Button, Paper, Stack, TextField, Typography } from '@mui/material';
import { createJwtToken, setAuthToken } from '../../../utils/security';

export default function LoginPage() {
  const navigate = useNavigate();
  const [accountNumber, setAccountNumber] = useState('');

  const handleLogin = useCallback(() => {
    const token = createJwtToken();
    setAuthToken(token);
    navigate('/customer-search', { replace: true });
  }, [navigate]);

  return (
    <Box
      sx={{
        minHeight: '100vh',
        bgcolor: 'background.default',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        p: 2,
      }}
    >
      <Paper sx={{ p: 4, width: '100%', maxWidth: 420, borderRadius: 3 }} elevation={3}>
        <Stack spacing={3}>
          <Typography variant="h5" sx={{ fontWeight: 700 }}>
            iView Banking Portal
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Login with any account number to continue to Customer 360 Search.
          </Typography>
          <TextField
            label="Account Number"
            placeholder="Enter Account No."
            value={accountNumber}
            onChange={(event) => setAccountNumber(event.target.value)}
            inputProps={{ inputMode: 'numeric', pattern: '[0-9]*', maxLength: 16 }}
            fullWidth
          />
          <Button
            variant="contained"
            color="primary"
            onClick={handleLogin}
            disabled={!accountNumber}
          >
            Continue
          </Button>
        </Stack>
      </Paper>
    </Box>
  );
}
