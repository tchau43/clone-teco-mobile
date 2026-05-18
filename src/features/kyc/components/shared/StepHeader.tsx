import { useTheme } from '@react-navigation/native';
import React from 'react';
import { TouchableOpacity } from 'react-native';
import Animated from 'react-native-reanimated';

import BackIcon from '@/assets/icons/BackIcon';
import LogoIcon from '@/assets/icons/LogoIcon';
import { Box } from '@/components/common/Layout';
import Text from '@/components/common/Text';
import { FontSize } from '@/theme/fonts';
import { Spacing } from '@/theme/spacing';

import { ProgressIndicator } from './ProgressIndicator';

type StepHeaderProps = {
  currentStep: number;
  totalSteps?: number;
  sectionTitle: string;
  title: string;
  titleAnimatedStyle: any;
  onBack: () => void;
  profileType?:
    | 'customer'
    | 'investment'
    | 'review-agreements'
    | 'identification';
  showSkip?: boolean;
  onSkip?: () => void;
};

export const StepHeader: React.FC<StepHeaderProps> = ({
  currentStep,
  totalSteps,
  sectionTitle,
  title,
  titleAnimatedStyle,
  onBack,
  profileType = 'customer',
  showSkip = false,
  onSkip,
}) => {
  const { colors } = useTheme();

  return (
    <Box>
      <Box
        flexDirection="row"
        alignItems="center"
        justifyContent="space-between"
        mb={16}
      >
        <Box
          width={44}
          height={44}
          borderRadius={22}
          backgroundColor="#F2F2F2"
          alignItems="center"
          justifyContent="center"
          onPress={onBack}
        >
          <BackIcon width={20} height={20} color="#AAAAAA" />
        </Box>

        <Box
          flex={1}
          alignItems="center"
          justifyContent="center"
          mx={Spacing.GAP}
        >
          <ProgressIndicator
            currentStep={currentStep}
            totalSteps={totalSteps}
            numberOfBars={4}
            activeBarIndex={
              profileType === 'customer'
                ? 0
                : profileType === 'investment'
                  ? 1
                  : profileType === 'review-agreements'
                    ? 2
                    : profileType === 'identification'
                      ? 3
                      : 0
            }
          />
        </Box>

        {showSkip ? (
          <TouchableOpacity onPress={onSkip}>
            <Text fontSize={16} color={colors.text}>
              Skip
            </Text>
          </TouchableOpacity>
        ) : (
          <Box
            width={44}
            height={44}
            alignItems="center"
            justifyContent="center"
          >
            <LogoIcon size={48} />
          </Box>
        )}
      </Box>

      <Box mb={8}>
        <Box mb={4}>
          <Text fontSize={FontSize.SMALL} color="#666666">
            {sectionTitle}
          </Text>
        </Box>
        <Animated.Text
          style={[
            titleAnimatedStyle,
            {
              fontSize: FontSize.TITLE_LARGE,
              color: colors.text,
              fontWeight: 'bold',
              width: '85%',
            },
          ]}
        >
          {title}
        </Animated.Text>
      </Box>
    </Box>
  );
};
