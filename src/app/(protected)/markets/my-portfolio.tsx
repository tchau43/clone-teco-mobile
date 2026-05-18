import Feather from '@expo/vector-icons/Feather';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useTheme } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import React from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import BackIcon from '@/assets/icons/BackIcon';
import { Box } from '@/components/common/Layout';
import RadialGradientBackground from '@/components/layout/RadialGradientBackground';
import PortfolioVerticalList from '@/features/home/components/PortfolioVerticalList';
import { BorderRadius } from '@/theme/borderRadius';
import { Spacing } from '@/theme/spacing';


const AVATAR_SIZE = 48;
const ICON_SIZE = 20;

const MyPortfolioScreen = () => {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { colors } = useTheme();

  const handleBackPress = () => {
    router.back();
  };

  return (
    <Box padding={insets.top} paddingX={Spacing.PADDING}>
      <RadialGradientBackground />
      <Box
        flexDirection="row"
        justifyContent={'space-between'}
        alignItems="center"
        gap={Spacing.GAP}
        marginBottom={Spacing.MARGIN}
      >
        <Box
          backgroundColor={colors.card}
          padding={14}
          rounded={BorderRadius.FULL}
          onPress={handleBackPress}
        >
          <BackIcon />
        </Box>
        <Box flexDirection="row" alignItems="center" gap={Spacing.GAP}>
          <Box
            width={AVATAR_SIZE}
            height={AVATAR_SIZE}
            rounded={BorderRadius.FULL}
            justifyContent="center"
            alignItems="center"
            backgroundColor={colors.card}
            borderColor={colors.cardBorder}
            borderWidth={1}
          >
            <Ionicons name="heart-outline" size={ICON_SIZE} color="black" />
          </Box>
          <Box
            width={AVATAR_SIZE}
            height={AVATAR_SIZE}
            rounded={BorderRadius.FULL}
            backgroundColor={colors.card}
            justifyContent="center"
            alignItems={'center'}
            borderColor={colors.cardBorder}
            borderWidth={1}
          >
            <Feather name="bell" size={ICON_SIZE} color="black" />
          </Box>
        </Box>
      </Box>
      <PortfolioVerticalList />
    </Box>
  );
};

export default MyPortfolioScreen;
