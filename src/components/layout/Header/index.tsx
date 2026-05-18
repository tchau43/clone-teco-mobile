// Main Header components
export { default as Header } from './Header';
export { default as TabHeader } from './variants/TabHeader';
export { default as TitleSubtitleHeader } from './TitleSubtitleHeader';
export { default as BaseHeader } from './BaseHeader';
export { default as BackButton } from './BackButton';

// Re-export Header types
export type { HeaderAction, TabHeaderProps } from './variants/TabHeader';
export type { TitleSubtitleHeaderProps } from './TitleSubtitleHeader';

// Re-export elements
export { default as HeaderIconButton } from './elements/HeaderIconButton';
export { default as HeaderLogoTitle } from './elements/HeaderLogoTitle';
export { default as HeaderTitle } from './elements/HeaderTitle';
export { default as HeaderSubtitle } from './elements/HeaderSubtitle';
export { default as HeaderAvatar } from './elements/HeaderAvatar';
export { default as NotificationIconWithBadge } from './elements/NotificationIconWithBadge';

// Re-export element types
export type { HeaderIconButtonProps } from './elements/HeaderIconButton';
export type { HeaderLogoTitleProps } from './elements/HeaderLogoTitle';
export type { HeaderTitleProps } from './elements/HeaderTitle';
export type { HeaderSubtitleProps } from './elements/HeaderSubtitle';

// Re-export variants
export { default as DetailHeader } from './variants/DetailHeader';
export type { DetailHeaderProps } from './variants/DetailHeader';
