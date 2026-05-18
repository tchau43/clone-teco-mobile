import { MaterialIcons } from '@expo/vector-icons';
import { Trans } from '@lingui/react/macro';
import { useTheme } from '@react-navigation/native';
import React from 'react';
import { StyleSheet, TouchableOpacity } from 'react-native';

import { Box } from '@/components/common/Layout';
import Text from '@/components/common/Text';
import { Spacing } from '@/theme/spacing';

import Users from '../../../assets/icons/Users';

interface InviteFriendsProps {
  onPress?: () => void;
}

export const InviteFriends: React.FC<InviteFriendsProps> = ({ onPress }) => {
  const { colors } = useTheme();

  return (
    <TouchableOpacity
      style={[styles.container, { backgroundColor: colors.surface }]}
      onPress={onPress}
    >
      <Box
        w={48}
        h={48}
        rounded={24}
        bgColor={colors.background}
        alignItems="center"
        justifyContent="center"
        mr={12}
        mb={Spacing.PADDING}
      >
        <Users width={24} height={24} color={colors.primary} />
      </Box>
      <Box
        flexDirection="row"
        justifyContent="space-between"
        w={'100%'}
        alignItems="center"
      >
        <Box>
          <Text style={[styles.title, { color: colors.text }]}>
            <Trans>Invite friends. Grow together.</Trans>
          </Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            <Trans>You and your friend each get $10 to invest.</Trans>
          </Text>
        </Box>
        <Box
          w={40}
          h={40}
          rounded={16}
          bgColor={colors.background}
          alignItems="center"
          justifyContent="center"
        >
          <MaterialIcons name="add" size={24} color={colors.text} />
        </Box>
      </Box>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'column',
    alignItems: 'flex-start',
    borderRadius: 16,
    padding: 16,
    marginHorizontal: 20,
    marginTop: 24,
    justifyContent: 'center',
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 12,
    fontWeight: '400',
  },
});
