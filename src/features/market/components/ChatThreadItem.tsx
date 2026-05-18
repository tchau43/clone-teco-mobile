import Image from '@d11/react-native-fast-image';
import { useTheme } from '@react-navigation/native';
import React from 'react';

import HeartIcon from '@/assets/icons/HeartIcon';
import { Box } from '@/components/common/Layout';
import Text from '@/components/common/Text';
import { BorderRadius } from '@/theme/borderRadius';
import { FontSize } from '@/theme/fonts';
import { Spacing } from '@/theme/spacing';



export interface ChatThreadData {
  id: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  message: string;
  timestamp: string;
  isOnline?: boolean;
  reactions?: string[];
}

interface ChatThreadItemProps {
  thread: ChatThreadData;
  onPress?: () => void;
}

const ChatThreadItem: React.FC<ChatThreadItemProps> = ({ thread, onPress }) => {
  const { colors } = useTheme();

  return (
    <Box
      paddingX={Spacing.PADDING}
      paddingY={Spacing.GAP}
      onPress={onPress}
      backgroundColor={colors.card}
      borderRadius={Spacing.MARGIN}
      marginBottom={Spacing.GAP}
    >
      <Box flexDirection="row" gap={Spacing.GAP}>
        <Box position="relative">
          <Box
            width={40}
            height={40}
            borderRadius={BorderRadius.FULL}
            overflow="hidden"
            backgroundColor={colors.background}
          >
            {thread.userAvatar ? (
              <Image
                source={{ uri: thread.userAvatar }}
                style={{ width: 40, height: 40 }}
                resizeMode="cover"
              />
            ) : (
              <Box
                flex={1}
                justifyContent="center"
                alignItems="center"
                backgroundColor={colors.primary}
              >
                <Text
                  fontSize={FontSize.SMALL}
                  fontWeight="medium"
                  color={colors.textInverse}
                >
                  {thread.userName.charAt(0).toUpperCase()}
                </Text>
              </Box>
            )}
          </Box>
        </Box>

        {/* Content */}
        <Box flex={1} gap={4}>
          {/* Name and timestamp */}
          <Box
            flexDirection="row"
            justifyContent="space-between"
            alignItems="center"
          >
            <Text fontSize={FontSize.MEDIUM} fontWeight="medium">
              {thread.userName}
            </Text>
            <Text fontSize={FontSize.EXTRA_SMALL} color={colors.textSecondary}>
              {thread.timestamp}
            </Text>
          </Box>

          <Text
            fontSize={FontSize.SMALL}
            color={colors.textSecondary}
            numberOfLines={2}
          >
            {thread.message}
          </Text>

          <HeartIcon size={16} />
        </Box>
      </Box>
    </Box>
  );
};

export default ChatThreadItem;
