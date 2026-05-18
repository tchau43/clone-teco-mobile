import Ionicons from '@expo/vector-icons/Ionicons';
import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';
import { useTheme } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useState } from 'react';
import { TextInput, Platform, TouchableOpacity } from 'react-native';

import { Box } from '@/components/common/Layout';
import { BorderRadius } from '@/theme/borderRadius';
import { FontSize } from '@/theme/fonts';
import { Spacing } from '@/theme/spacing';


interface ChatInputProps {
  onSend: (message: string) => void;
  placeholder?: string;
}

const ChatInput: React.FC<ChatInputProps> = ({ onSend, placeholder }) => {
  const { colors } = useTheme();
  const { i18n } = useLingui();
  const finalPlaceholder =
    placeholder || i18n._(msg`Share your thoughts on AMD...`);
  // SafeAreaInsets
  const [message, setMessage] = useState('');

  const handleSend = () => {
    if (message.trim()) {
      onSend(message.trim());
      setMessage('');
    }
  };

  return (
    <Box
      paddingX={Spacing.PADDING}
      paddingY={Spacing.GAP}
      position={'relative'}
      marginTop={40}
      marginBottom={10}
    >
      <Box flexDirection="row" gap={Spacing.GAP} alignItems="center">
        <Box
          flex={1}
          paddingX={Spacing.GAP}
          paddingY={Platform.OS === 'ios' ? Spacing.BASE : 8}
          backgroundColor={colors.card}
          borderRadius={BorderRadius.FULL}
          flexDirection="row"
          alignItems="center"
          gap={Spacing.BASE}
        >
          <TextInput
            value={message}
            onChangeText={setMessage}
            placeholder={finalPlaceholder}
            placeholderTextColor={colors.textSecondary}
            style={{
              flex: 1,
              fontSize: FontSize.SMALL,
              color: colors.text,
              paddingVertical: Spacing.BASE,
            }}
            multiline={false}
            maxLength={500}
            onSubmitEditing={handleSend}
          />

          <Ionicons name="mic-outline" size={20} color={colors.textSecondary} />
        </Box>

        <TouchableOpacity
          onPress={handleSend}
          disabled={!message.trim()}
          style={{ opacity: message.trim() ? 1 : 0.5 }}
        >
          <LinearGradient
            colors={[colors.accent, colors.primary]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={{
              width: 44,
              height: 44,
              borderRadius: BorderRadius.FULL,
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <Ionicons name="paper-plane" size={20} color={colors.textInverse} />
          </LinearGradient>
        </TouchableOpacity>
      </Box>
    </Box>
  );
};

export default ChatInput;
