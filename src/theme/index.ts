import { DarkTheme, DefaultTheme } from '@react-navigation/native';

import button from '@/theme/button';
import { brandColors, colorVariants } from '@/theme/colors';

export { shadows } from '@/theme/shadows';
export { marketTypography } from '@/theme/fonts';

export const lightColors = {
  background: brandColors.white,
  surface: brandColors.white,
  surfaceElevated: brandColors.white,
  surfaceSecondary: brandColors.gray,

  text: brandColors.black,
  textSecondary: brandColors.mediumGray,
  textTertiary: brandColors.darkGray,
  textInverse: brandColors.white,
  textOnPrimary: brandColors.white,

  primary: brandColors.green,
  primaryDark: brandColors.darkGreen,
  primaryDarkest: brandColors.darkestGreen,
  accent: brandColors.yellow,

  success: brandColors.green,
  error: brandColors.red,
  warning: brandColors.yellow,
  info: brandColors.green,

  kycStepCompleted: brandColors.green,
  kycStepInProgress: brandColors.orange,
  kycStepLocked: brandColors.mediumGray,

  border: colorVariants.blackTransparent[10],
  borderLight: colorVariants.blackTransparent[5],
  divider: colorVariants.blackTransparent[10],
  overlay: colorVariants.blackTransparent[50],

  buttonPrimary: brandColors.green,
  buttonPrimaryHover: brandColors.darkGreen,
  buttonSecondary: brandColors.yellow,
  buttonDisabled: brandColors.mediumGray,
  buttonText: brandColors.white,
  buttonTextSecondary: brandColors.darkestGreen,

  tabActive: brandColors.darkGreen,
  tabInactive: brandColors.mediumGray,
  tabBackground: brandColors.white,
  tabIconActive: brandColors.white,
  tabIconInactive: brandColors.darkestGreen,

  bottomTab: brandColors.white,
  bottomTabActive: brandColors.darkGreen,
  bottomTabIcon: brandColors.darkGreen,
  bottomTabActiveIcon: brandColors.white,

  chartPositive: brandColors.green,
  chartNegative: brandColors.red,
  chartLine: brandColors.green,
  chartGradientStart: colorVariants.greenTransparent[50],
  chartGradientEnd: colorVariants.greenTransparent[5],
  chartGrid: colorVariants.blackTransparent[10],
  chartAxis: brandColors.mediumGray,

  cardBackground: brandColors.white,
  cardBorder: colorVariants.blackTransparent[10],
  cardShadow: colorVariants.blackTransparent[10],

  inputBackground: brandColors.white,
  inputBorder: colorVariants.blackTransparent[10],
  inputBorderFocus: brandColors.green,
  inputPlaceholder: brandColors.mediumGray,
  inputText: brandColors.darkestGreen,

  priceChangeUp: brandColors.green,
  priceChangeDown: brandColors.red,

  link: brandColors.darkGreen,
  linkHover: brandColors.green,

  backgroundIconCard: brandColors.gray,
  backgroundHighlight: colorVariants.yellowTransparent[20],
  backgroundSuccess: colorVariants.greenTransparent[10],
  backgroundError: colorVariants.redTransparent[10],

  onPrimary: brandColors.white,
  onSecondary: brandColors.mediumGray,
  onSurface: brandColors.darkestGreen,
  onBackground: brandColors.darkestGreen,
  onError: brandColors.white,
  placeholder: brandColors.mediumGray,
  card: brandColors.white,
  notification: brandColors.red,
  seeAll: brandColors.darkestGreen,
  textDarkest: brandColors.darkestGreen,
  primaryVariant: brandColors.darkGreen,
  primaryVariant2: brandColors.darkestGreen,

  progressBarBackground: brandColors.neutralGray,
  progressBarFill: brandColors.mediumGray,

  palette: { ...brandColors, ...colorVariants },
};

export const darkColors = {
  background: brandColors.black,
  surface: brandColors.darkGray,
  surfaceElevated: brandColors.darkestGreen,
  surfaceSecondary: colorVariants.whiteTransparent[10],

  text: brandColors.white,
  textSecondary: brandColors.mediumGray,
  textTertiary: brandColors.gray,
  textInverse: brandColors.black,
  textOnPrimary: brandColors.white,

  primary: brandColors.green,
  primaryDark: brandColors.darkGreen,
  primaryDarkest: brandColors.darkestGreen,
  accent: brandColors.yellow,

  success: brandColors.green,
  error: brandColors.red,
  warning: brandColors.yellow,
  info: brandColors.green,

  border: colorVariants.whiteTransparent[20],
  borderLight: colorVariants.whiteTransparent[10],
  divider: colorVariants.whiteTransparent[10],
  overlay: colorVariants.blackTransparent[85],

  buttonPrimary: brandColors.green,
  buttonPrimaryHover: brandColors.darkGreen,
  buttonSecondary: brandColors.yellow,
  buttonDisabled: brandColors.mediumGray,
  buttonText: brandColors.white,
  buttonTextSecondary: brandColors.black,

  tabActive: brandColors.green,
  tabInactive: brandColors.mediumGray,
  tabBackground: brandColors.darkGray,
  tabIconActive: brandColors.white,
  tabIconInactive: brandColors.mediumGray,

  bottomTab: brandColors.darkGray,
  bottomTabActive: brandColors.green,
  bottomTabIcon: brandColors.white,
  bottomTabActiveIcon: brandColors.white,

  chartPositive: brandColors.green,
  chartNegative: brandColors.red,
  chartLine: brandColors.green,
  chartGradientStart: colorVariants.greenTransparent[50],
  chartGradientEnd: colorVariants.greenTransparent[5],
  chartGrid: colorVariants.whiteTransparent[10],
  chartAxis: brandColors.mediumGray,

  cardBackground: brandColors.darkGray,
  cardBorder: colorVariants.whiteTransparent[10],
  cardShadow: colorVariants.blackTransparent[20],

  inputBackground: brandColors.darkGray,
  inputBorder: colorVariants.whiteTransparent[20],
  inputBorderFocus: brandColors.green,
  inputPlaceholder: brandColors.mediumGray,
  inputText: brandColors.white,

  priceChangeUp: brandColors.green,
  priceChangeDown: brandColors.red,

  link: brandColors.green,
  linkHover: brandColors.yellow,

  backgroundIconCard: brandColors.darkestGreen,
  backgroundHighlight: colorVariants.yellowTransparent[20],
  backgroundSuccess: colorVariants.greenTransparent[20],
  backgroundError: colorVariants.redTransparent[20],

  onPrimary: brandColors.white,
  onSecondary: brandColors.white,
  onSurface: brandColors.white,
  onBackground: brandColors.white,
  onError: brandColors.white,
  placeholder: brandColors.mediumGray,
  card: brandColors.darkGray,
  notification: brandColors.red,
  seeAll: brandColors.white,
  primaryVariant: brandColors.darkGreen,
  primaryVariant2: brandColors.darkestGreen,

  progressBarBackground: brandColors.neutralGray,
  progressBarFill: brandColors.mediumGray,

  palette: { ...brandColors, ...colorVariants },
};

export const lightTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    ...lightColors,
  },
  components: {
    button: button(lightColors),
  },
};

export const darkTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    ...darkColors,
  },
  components: {
    button: button(lightColors),
  },
};

export type ColorType = typeof lightColors;
export type ComponentThemeType = typeof lightTheme.components;
