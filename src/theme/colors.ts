export const brandColors = {
  white: '#FFFFFF',
  gray: '#F0F5F8',
  yellow: '#EDFF80',
  green: '#36D86C',
  darkGreen: '#227856',
  darkestGreen: '#11332D',

  red: '#FB4E4C',
  black: '#071513',
  darkGray: '#282E2D',
  mediumGray: '#929292',
  neutralGray: '#E9E9E9',
  orange: '#D88736',

  tekoYellow: '#D9F750',
  emeraldGreen: '#279C5C',
  jungleGreen: '#1E3B33',
} as const;

export const colorVariants = {
  greenTransparent: {
    85: 'rgba(54, 216, 108, 0.85)',
    50: 'rgba(54, 216, 108, 0.5)',
    20: 'rgba(54, 216, 108, 0.2)',
    10: 'rgba(54, 216, 108, 0.1)',
    5: 'rgba(54, 216, 108, 0.05)',
  },
  darkGreenTransparent: {
    85: 'rgba(34, 120, 86, 0.85)',
    50: 'rgba(34, 120, 86, 0.5)',
    20: 'rgba(34, 120, 86, 0.2)',
    10: 'rgba(34, 120, 86, 0.1)',
  },
  yellowTransparent: {
    85: 'rgba(237, 255, 128, 0.85)',
    50: 'rgba(237, 255, 128, 0.5)',
    20: 'rgba(237, 255, 128, 0.2)',
    10: 'rgba(237, 255, 128, 0.1)',
  },
  redTransparent: {
    85: 'rgba(251, 78, 76, 0.85)',
    50: 'rgba(251, 78, 76, 0.5)',
    20: 'rgba(251, 78, 76, 0.2)',
    10: 'rgba(251, 78, 76, 0.1)',
    5: 'rgba(251, 78, 76, 0.05)',
  },
  blackTransparent: {
    85: 'rgba(7, 21, 19, 0.85)',
    50: 'rgba(7, 21, 19, 0.5)',
    20: 'rgba(7, 21, 19, 0.2)',
    10: 'rgba(7, 21, 19, 0.1)',
    5: 'rgba(7, 21, 19, 0.05)',
  },
  whiteTransparent: {
    85: 'rgba(255, 255, 255, 0.85)',
    50: 'rgba(255, 255, 255, 0.5)',
    20: 'rgba(255, 255, 255, 0.2)',
    10: 'rgba(255, 255, 255, 0.1)',
    5: 'rgba(255, 255, 255, 0.05)',
    0: 'rgba(255, 255, 255, 0)',
  },
  grayTransparent: {
    50: 'rgba(240, 245, 248, 0.5)',
    20: 'rgba(240, 245, 248, 0.2)',
    10: 'rgba(240, 245, 248, 0.1)',
  },
} as const;

export const colors = {
  ...brandColors,
  ...colorVariants,
} as const;
