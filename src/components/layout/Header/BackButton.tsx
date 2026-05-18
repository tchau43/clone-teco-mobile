import { useTheme } from '@react-navigation/native';
import React from 'react';
import { Pressable } from 'react-native';

import BackIcon from '@/assets/icons/BackIcon';
import { Box } from '@/components/common/Layout';
import { shadows } from '@/theme/shadows';

interface BackButtonProps {
  onPress: () => void;
}

const BackButton: React.FC<BackButtonProps> = ({ onPress }) => {
  const { colors } = useTheme();

  return (
    <Pressable onPress={onPress}>
      <Box
        w={48}
        h={48}
        borderRadius={24}
        bgColor="white"
        alignItems="center"
        justifyContent="center"
        style={shadows.card}
      >
        <BackIcon size={20} color={colors.text} />
      </Box>
    </Pressable>
  );
};

export default BackButton;
