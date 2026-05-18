import Image from '@d11/react-native-fast-image';
import { useTheme } from '@react-navigation/native';
import React from 'react';

import { Box } from '@/components/common/Layout';
import Text from '@/components/common/Text';
import { BorderRadius } from '@/theme/borderRadius';
import { FontSize } from '@/theme/fonts';
import { Spacing } from '@/theme/spacing';


export interface ChatMessageData {
  id: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  message: string;
  timestamp: string;
  isCurrentUser?: boolean;
}

interface ChatMessageProps {
  message: ChatMessageData;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const { colors } = useTheme();
  const isCurrentUser = message.isCurrentUser;

  return (
    <Box
      flexDirection={isCurrentUser ? 'row-reverse' : 'row'}
      gap={Spacing.BASE}
      paddingX={Spacing.PADDING}
      marginBottom={Spacing.GAP}
    >
      {/* Avatar */}
      <Box
        width={32}
        height={32}
        borderRadius={BorderRadius.FULL}
        overflow="hidden"
        backgroundColor={colors.background}
      >
        {message.userAvatar ? (
          <Image
            source={{ uri: message.userAvatar }}
            style={{ width: 32, height: 32 }}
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
              fontWeight="semibold"
              color={colors.textInverse}
            >
              {message.userName.charAt(0).toUpperCase()}
            </Text>
          </Box>
        )}
      </Box>

      {/* Message Bubble */}
      <Box flex={1} alignItems={isCurrentUser ? 'flex-end' : 'flex-start'}>
        {/* User Name (only for others) */}
        {!isCurrentUser && (
          <Text
            fontSize={FontSize.EXTRA_SMALL}
            fontWeight="medium"
            color={colors.textSecondary}
            style={{ marginBottom: 4 }}
          >
            {message.userName}
          </Text>
        )}

        <Box
          maxW="80%"
          paddingX={Spacing.GAP}
          paddingY={Spacing.BASE}
          backgroundColor={isCurrentUser ? colors.primaryDark : colors.card}
          borderRadius={Spacing.RADIUS * 2}
          borderTopRightRadius={isCurrentUser ? 4 : Spacing.RADIUS * 2}
          borderTopLeftRadius={isCurrentUser ? Spacing.RADIUS * 2 : 4}
        >
          <Text
            fontSize={FontSize.SMALL}
            fontWeight="normal"
            color={isCurrentUser ? colors.textInverse : colors.text}
          >
            {message.message}
          </Text>
        </Box>

        <Text
          fontSize={FontSize.EXTRA_SMALL}
          fontWeight="normal"
          color={colors.textSecondary}
          style={{ marginTop: 4 }}
        >
          {message.timestamp}
        </Text>
      </Box>
    </Box>
  );
};

export default ChatMessage;
