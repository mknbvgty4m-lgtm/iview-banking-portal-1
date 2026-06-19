import { APP_COLORS } from '../utils/styleConstants';

export const palette = {
  primary: {
    main: APP_COLORS.primary,
    dark: APP_COLORS.primaryDark,
    contrastText: APP_COLORS.white,
  },
  secondary: {
    main: APP_COLORS.secondary,
    light: APP_COLORS.secondaryLight,
    contrastText: APP_COLORS.white,
  },
  background: {
    default: APP_COLORS.background,
    paper: APP_COLORS.surface,
  },
  divider: APP_COLORS.border,
};
