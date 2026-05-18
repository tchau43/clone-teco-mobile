import Image from '@d11/react-native-fast-image';
import React from 'react';
import { StyleSheet } from 'react-native';

import { Box } from '@/components/common/Layout';
import { BorderRadius } from '@/theme/borderRadius';

import { HEADER_ICON_SIZE } from '../constants';

const AVATAR_SIZE = HEADER_ICON_SIZE;

export interface HeaderAvatarProps {
  uri: string;
  size?: number;
  onPress?: () => void;
}

const HeaderAvatar: React.FC<HeaderAvatarProps> = ({
  uri,
  size = AVATAR_SIZE,
  onPress,
}) => {
  return (
    <Box onPress={onPress}>
      <Image
        source={{ uri }}
        style={[
          styles.avatar,
          {
            width: size,
            height: size,
            borderRadius: size / 2,
          },
        ]}
      />
    </Box>
  );
};

const styles = StyleSheet.create({
  avatar: {
    borderRadius: BorderRadius.FULL,
  },
});

export default HeaderAvatar;
