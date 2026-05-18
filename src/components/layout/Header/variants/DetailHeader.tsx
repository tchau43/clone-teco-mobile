import Ionicons from '@expo/vector-icons/Ionicons';
import { useRouter, useNavigation } from 'expo-router';
import React from 'react';
import type { ReactNode } from 'react';

import { BackButton } from '@/components/layout/Header/index';
import { Spacing } from '@/theme/spacing';

import BaseHeader from '../BaseHeader';
import HeaderIconButton from '../elements/HeaderIconButton';
import HeaderLogoTitle from '../elements/HeaderLogoTitle';
import HeaderTitle from '../elements/HeaderTitle';

const ICON_SIZE = 20;

export interface DetailHeaderProps {
  title?: string;

  logoUri?: string;

  subtitle?: string;

  centerContent?: ReactNode;

  onBackPress?: () => void;

  showBackButton?: boolean;

  showFavorite?: boolean;

  isFavorite?: boolean;

  onFavoritePress?: () => void;

  rightContent?: ReactNode;

  marginBottom?: number;
}

const DetailHeader: React.FC<DetailHeaderProps> = ({
  title,
  logoUri,
  subtitle,
  centerContent,
  onBackPress,
  showBackButton,
  showFavorite = false,
  isFavorite = false,
  onFavoritePress,
  rightContent,
  marginBottom = Spacing.MARGIN,
}) => {
  const router = useRouter();
  const navigation = useNavigation();

  const handleBackPress = onBackPress || (() => router.back());

  const canGoBack =
    showBackButton !== undefined ? showBackButton : navigation.canGoBack();

  let center: ReactNode = null;
  if (centerContent) {
    center = centerContent;
  } else if (logoUri && title) {
    center = (
      <HeaderLogoTitle logoUri={logoUri} title={title} subtitle={subtitle} />
    );
  } else if (title) {
    center = <HeaderTitle title={title} />;
  }

  let right: ReactNode = null;
  if (rightContent) {
    right = rightContent;
  } else if (showFavorite) {
    right = (
      <HeaderIconButton
        icon={
          <Ionicons
            name={isFavorite ? 'heart' : 'heart-outline'}
            size={ICON_SIZE}
            color={isFavorite ? 'red' : 'black'}
          />
        }
        onPress={onFavoritePress}
      />
    );
  }

  return (
    <BaseHeader
      left={canGoBack ? <BackButton onPress={handleBackPress} /> : null}
      center={center}
      right={right}
      marginBottom={marginBottom}
    />
  );
};

export default DetailHeader;
