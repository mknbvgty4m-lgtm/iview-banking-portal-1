import { Badge, Box, IconButton, Tooltip } from '@mui/material';
import NotificationsNoneOutlinedIcon from '@mui/icons-material/NotificationsNoneOutlined';

interface NotificationBellProps {
  count: number;
  onClick?: () => void;
}

export const NotificationBell = ({ count, onClick }: NotificationBellProps) => (
  <Tooltip title="Notifications">
    <IconButton onClick={onClick} color="inherit" aria-label="notifications">
      <Badge badgeContent={count} color="error">
        <NotificationsNoneOutlinedIcon />
      </Badge>
    </IconButton>
  </Tooltip>
);
