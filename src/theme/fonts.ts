export const fonts = {
  HelveticaNeue: {
    Thin: 'HelveticaNeue-Thin',
    Light: 'HelveticaNeue-Light',
    Regular: 'HelveticaNeue-Roman',
    Medium: 'HelveticaNeue-Medium',
    Bold: 'HelveticaNeue-Bold',
  },
} as const;

export enum FontSize {
  EXTRA_SMALL = 10,
  SMALL = 12,
  BASE = 13,
  MEDIUM = 14,
  LARGE = 16,
  EXTRA_LARGE = 18,
  EXTRA_EXTRA_LARGE = 20,
  TITLE_LARGE = 32
}

export const marketTypography = {
  display: {
    fontSize: 32,
    fontWeight: '700' as const,
    lineHeight: 40,
  },
  heading: {
    fontSize: 17,
    fontWeight: '600' as const,
    lineHeight: 24,
  },
  subheading: {
    fontSize: 15,
    fontWeight: '600' as const,
    lineHeight: 22,
  },
  body: {
    fontSize: 14,
    fontWeight: '500' as const,
    lineHeight: 20,
  },
  bodyRegular: {
    fontSize: 14,
    fontWeight: '400' as const,
    lineHeight: 20,
  },
  caption: {
    fontSize: 12,
    fontWeight: '500' as const,
    lineHeight: 16,
  },
  captionRegular: {
    fontSize: 12,
    fontWeight: '400' as const,
    lineHeight: 16,
  },
  small: {
    fontSize: 13,
    fontWeight: '500' as const,
    lineHeight: 18,
  },
  tiny: {
    fontSize: 10,
    fontWeight: '600' as const,
    lineHeight: 14,
  },
} as const;
