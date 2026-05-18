import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';
import { useTheme } from '@react-navigation/native';
import React, { useRef, useEffect } from 'react';
import { ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import type { ViewStyle } from 'react-native';

import { Box } from '@/components/common/Layout';
import Text from '@/components/common/Text';
import { FontSize } from '@/theme/fonts';
import { Spacing } from '@/theme/spacing';

import ChatInput from './ChatInput';
import ChatMessage from './ChatMessage';
import type { ChatMessageData } from './ChatMessage';

interface ChatRoomProps {
  messages: ChatMessageData[];
  onSendMessage: (message: string) => void;
  currentUserId: string;
  currentUserName: string;
  style?: ViewStyle;
}

const ChatRoom: React.FC<ChatRoomProps> = ({
  messages,
  onSendMessage,
  currentUserId,
  currentUserName,
  style,
}) => {
  const { colors } = useTheme();
  const { i18n } = useLingui();
  const scrollViewRef = useRef<ScrollView>(null);

  useEffect(() => {
    scrollViewRef.current?.scrollToEnd({ animated: true });
  }, [messages]);

  if (messages.length === 0) {
    return (
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <Box flex={1} justifyContent="center" alignItems="center" style={style}>
          <Text
            fontSize={FontSize.MEDIUM}
            fontWeight="normal"
            color={colors.textSecondary}
          >
            {i18n._(msg`No messages yet. Start the conversation!`)}
          </Text>
        </Box>
        <ChatInput onSend={onSendMessage} />
      </KeyboardAvoidingView>
    );
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={{ flex: 1 }}
      keyboardVerticalOffset={100}
    >
      <Box flex={1} style={style}>
        {/* Messages List */}
        <ScrollView
          ref={scrollViewRef}
          contentContainerStyle={{ paddingTop: Spacing.PADDING }}
          showsVerticalScrollIndicator={false}
        >
          {messages.map(message => (
            <ChatMessage
              key={message.id}
              message={{
                ...message,
                isCurrentUser: message.userId === currentUserId,
              }}
            />
          ))}
        </ScrollView>

        <ChatInput onSend={onSendMessage} />
      </Box>
    </KeyboardAvoidingView>
  );
};

export default ChatRoom;
