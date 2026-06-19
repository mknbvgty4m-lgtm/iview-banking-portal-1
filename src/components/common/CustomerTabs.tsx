import { Tabs, Tab, Box } from '@mui/material';
import { SyntheticEvent } from 'react';

interface CustomerTabsProps {
  value: string;
  options: { value: string; label: string }[];
  onChange: (event: SyntheticEvent, value: string) => void;
}

export const CustomerTabs = ({ value, options, onChange }: CustomerTabsProps) => (
  <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
    <Tabs
      value={value}
      onChange={onChange}
      aria-label="customer navigation tabs"
      variant="scrollable"
      scrollButtons="auto"
      TabIndicatorProps={{ sx: { height: 3, borderRadius: 3, bgcolor: 'primary.main' } }}
    >
      {options.map((option) => (
        <Tab
          key={option.value}
          value={option.value}
          label={option.label}
          sx={{
            color: value === option.value ? 'primary.main' : 'text.secondary',
            textTransform: 'none',
            fontWeight: 600,
          }}
        />
      ))}
    </Tabs>
  </Box>
);
