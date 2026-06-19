import React from 'react';
import { Avatar, Box, IconButton, Badge, Stack, Typography } from '@mui/material';
import NotificationsNoneIcon from '@mui/icons-material/NotificationsNone';
import { APP_GRADIENTS } from '../../utils/styleConstants';

interface HeaderBarProps {
  title?: string;
  notificationCount?: number;
  userName: string;
  employeeId: string;
  lastLogin: string;
  onNotificationClick?: () => void;
}

const HeaderBar: React.FC<HeaderBarProps> = ({
  title = 'View 360',
  notificationCount = 5,
  userName,
  employeeId,
  lastLogin,
  onNotificationClick,
}) => {
  return (
    <Box
      component="header"
      sx={{
        minHeight: 72,
        width: '100%',
        px: { xs: 2, md: 4 },
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        background: APP_GRADIENTS.header,
        color: 'common.white',
        boxShadow: '0px 4px 16px rgba(0,0,0,0.08)',
      }}
    >
      <Stack direction="row" alignItems="center" spacing={2}>
        <Box
          sx={{
            width: 44,
            height: 40,
            borderRadius: 2,
            bgcolor: 'background.paper',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Typography sx={{ color: 'primary.main', fontWeight: 700, fontSize: 18 }}>i</Typography>
        </Box>

        <Typography variant="h6" sx={{ fontWeight: 700, color: 'common.white', letterSpacing: '0.5px' }}>
          {title}
        </Typography>
      </Stack>

      <Stack direction="row" alignItems="center" spacing={2}>
        <IconButton
          onClick={onNotificationClick}
          sx={{ color: 'common.white', p: 1, borderRadius: 2 }}
          aria-label="notifications"
        >
          <Badge badgeContent={notificationCount} color="error" overlap="circular">
            <NotificationsNoneIcon />
          </Badge>
        </IconButton>

        <Avatar
          sx={{ width: 40, height: 40, bgcolor: 'common.white', color: 'text.primary', fontWeight: 700 }}
          aria-label="user avatar"
        >
          {userName?.charAt(0)?.toUpperCase()}
        </Avatar>

        <Box sx={{ textAlign: 'right' }}>
          <Typography sx={{ fontSize: 15, fontWeight: 700, color: 'common.white', lineHeight: 1.2 }}>
            {userName}
          </Typography>
          <Typography sx={{ fontSize: 12, color: 'common.white', opacity: 0.92 }}>
            {employeeId}
          </Typography>
          <Typography sx={{ fontSize: 12, color: 'common.white', opacity: 0.8 }}>
            Last Login: {lastLogin}
          </Typography>
        </Box>
      </Stack>
    </Box>
  );
};

export default HeaderBar;