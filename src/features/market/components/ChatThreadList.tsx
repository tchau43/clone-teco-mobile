import { useTheme } from '@react-navigation/native';
import React from 'react';
import type { ViewStyle } from 'react-native';
import { ScrollView } from 'react-native';

import { Box } from '@/components/common/Layout';
import Text from '@/components/common/Text';
import { FontSize } from '@/theme/fonts';
import { Spacing } from '@/theme/spacing';

import ChatThreadItem from './ChatThreadItem';
import type { ChatThreadData } from './ChatThreadItem';


interface ChatThreadListProps {
  threads: ChatThreadData[];
  onThreadPress?: (threadId: string) => void;
  style?: ViewStyle;
}

const ChatThreadList: React.FC<ChatThreadListProps> = ({
  threads,
  onThreadPress,
  style,
}) => {
  const { colors } = useTheme();

  if (threads.length === 0) {
    return (
      <Box flex={1} justifyContent="center" alignItems="center" style={style}>
        <Text
          fontSize={FontSize.MEDIUM}
          fontWeight="normal"
          color={colors.textSecondary}
        >
          No comments yet. Be the first to share!
        </Text>
      </Box>
    );
  }

  return (
    <ScrollView
      style={style}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{
        paddingBottom: Spacing.PADDING,
        paddingHorizontal: Spacing.PADDING,
      }}
    >
      {threads.map(thread => (
        <ChatThreadItem
          key={thread.id}
          thread={thread}
          onPress={() => onThreadPress?.(thread.id)}
        />
      ))}
    </ScrollView>
  );
};

export default ChatThreadList;
