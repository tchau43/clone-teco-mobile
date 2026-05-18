import { useTheme } from '@react-navigation/native';
import React, { memo } from 'react';
import { Dimensions } from 'react-native';
import Svg, {
  Defs,
  LinearGradient,
  RadialGradient,
  Stop,
  Rect,
} from 'react-native-svg';

import LogoIcon from '@/assets/icons/LogoIcon';
import { Box } from '@/components/common/Layout';
import Text from '@/components/common/Text';

const { width: screenWidth } = Dimensions.get('window');
const cardWidth = Math.floor(screenWidth - 32);

const CashCard = () => {
  const { colors } = useTheme();
  return (
    <Box position="relative" alignItems="center">
      <Svg width={cardWidth} height={180}>
        <Defs>
          <LinearGradient id="greenBase" x1="0%" y1="0%" x2="100%" y2="0%">
            <Stop offset="0%" stopColor="#9FE870" />
            <Stop offset="100%" stopColor="#2CA761" />
          </LinearGradient>

          <RadialGradient id="dot1" cx="100%" cy="0%" rx="65%" ry="90%">
            <Stop offset="0%" stopColor="#E6FF6E" stopOpacity={0.5} />
            <Stop offset="50%" stopColor="#E6FF6E" stopOpacity={0.2} />
            <Stop offset="100%" stopColor="#E6FF6E" stopOpacity={0} />
          </RadialGradient>

          <RadialGradient id="dot2" cx="80%" cy="50%" rx="30%" ry="30%">
            <Stop offset="0%" stopColor="#E6FF6E" stopOpacity={0.15} />
            <Stop offset="100%" stopColor="#E6FF6E" stopOpacity={0} />
          </RadialGradient>

          <RadialGradient id="dot3" cx="0%" cy="40%" rx="45%" ry="80%">
            <Stop offset="0%" stopColor="#E6FF6E" stopOpacity={0.4} />
            <Stop offset="45%" stopColor="#E6FF6E" stopOpacity={0.15} />
            <Stop offset="100%" stopColor="#E6FF6E" stopOpacity={0} />
          </RadialGradient>
        </Defs>

        <Rect
          x={0}
          y={0}
          width={cardWidth}
          height={180}
          rx={16}
          ry={16}
          fill="url(#greenBase)"
        />

        <Rect width="100%" height="140" rx={16} fill="url(#dot3)" />
        <Rect width="100%" height="140" rx={16} fill="url(#dot2)" />
        <Rect width="100%" height="140" rx={16} fill="url(#dot1)" />
      </Svg>
      <Box position="absolute" top={0} left={0} right={0} bottom={0}>
        <Box py={40} pl={50} px={20} flex={1}>
          <Box
            flexDirection="row"
            justifyContent="space-between"
            alignItems="flex-start"
          >
            <Text color={'white'} fontSize={14} fontWeight="medium">
              HILLERY NEVELIN
            </Text>
            <LogoIcon size={36} color={colors.accent} />
          </Box>

          <Text fontSize={40} fontWeight="medium" color={colors.palette.white}>
            $5,000.00
          </Text>
        </Box>
      </Box>
    </Box>
  );
};

export default memo(CashCard);
