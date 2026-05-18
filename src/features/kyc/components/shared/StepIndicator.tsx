import { useTheme } from '@react-navigation/native';
import React from 'react';

import Check from '@/assets/icons/Check';
import { Box } from '@/components/common/Layout';

type StepIndicatorProps = {
  type: 'initial' | 'completed' | 'partial';
  totalSteps?: number;
  completedSteps?: number;
};

export const StepIndicator: React.FC<StepIndicatorProps> = ({
  type,
  totalSteps = 4,
  completedSteps = 0,
}) => {
  const { colors } = useTheme();

  if (type === 'initial') {
    return (
      <Box flexDirection="row" alignItems="center" justifyContent="flex-start">
        {[0, 1, 2, 3].map(step => (
          <Box
            key={step}
            width={32}
            height={4}
            borderRadius={4}
            backgroundColor={'#22785626'}
            mr={step < 3 ? 16 : 0}
          />
        ))}
      </Box>
    );
  }

  if (type === 'partial') {
    const steps = Array.from({ length: totalSteps }, (_, i) => i);
    return (
      <Box
        flexDirection="row"
        alignItems="center"
        justifyContent="flex-start"
      >
        {steps.map((step, index) => {
          const isCompleted = index < completedSteps;
          return (
            <Box key={step} flexDirection="row" alignItems="center">
              {isCompleted ? (
                <Box
                  width={20}
                  height={20}
                  borderRadius={12}
                  backgroundColor={colors.primaryDark}
                  alignItems="center"
                  justifyContent="center"
                  mr={index < totalSteps - 1 ? 16 : 0}
                >
                  <Check size={15} color="white" />
                </Box>
              ) : (
                <Box
                  width={32}
                  height={4}
                  borderRadius={4}
                  backgroundColor="#E5E5E5"
                  mr={index < totalSteps - 1 ? 16 : 0}
                />
              )}
            </Box>
          );
        })}
      </Box>
    );
  }

  return (
    <Box
      flexDirection="row"
      alignItems="center"
      justifyContent="flex-start"
    >
      <Box
        width={20}
        height={20}
        borderRadius={12}
        backgroundColor={colors.primaryDark}
        alignItems="center"
        justifyContent="center"
        mr={16}
      >
        <Check size={15} color="white" />
      </Box>
      {[1, 2, 3].map(step => (
        <Box
          key={step}
          width={32}
          height={4}
          borderRadius={4}
          backgroundColor="#E5E5E5"
          mr={step < 3 ? 16 : 0}
        />
      ))}
    </Box>
  );
};

