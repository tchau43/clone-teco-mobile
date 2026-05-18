import Image from '@d11/react-native-fast-image';
import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';
import { useTheme } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import React, { FC } from 'react';
import { FlatList, StyleProp, StyleSheet, ViewStyle } from 'react-native';

import { Box } from '@/components/common/Layout';
import Text from '@/components/common/Text';
import { FRIENDS_INVESTED_DATA, type User } from '@/constants/user-data';
import { BorderRadius } from '@/theme/borderRadius';
import { FontSize } from '@/theme/fonts';
import { Spacing } from '@/theme/spacing';

type SocialProofProps = {
  style?: StyleProp<ViewStyle>;
};

type SocialProofItemProps = {
  data: User;
};

const AVATAR_SIZE = 48;
const AVATAR_WIDTH = AVATAR_SIZE + 4;
const GRADIENT_BORDER_WIDTH = 4;
const GRADIENT_WRAPPER_SIZE = AVATAR_SIZE + GRADIENT_BORDER_WIDTH * 2;

const FriendsInvestedItem: FC<SocialProofItemProps> = ({
  data,
}: {
  data: User;
}) => {
  const { colors } = useTheme();

  return (
    <Box
      justifyContent={'center'}
      alignItems={'center'}
      marginLeft={Spacing.BASE}
      gap={Spacing.BASE / 2}
    >
      <LinearGradient
        colors={
          data.activeBorder
            ? [colors.primary, colors.primaryDark]
            : ['transparent', 'transparent']
        }
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradientWrapper}
      >
        <Box
          backgroundColor={colors.card}
          borderRadius={GRADIENT_WRAPPER_SIZE / 2}
          boxSize={AVATAR_WIDTH}
          justifyContent={'center'}
          alignItems={'center'}
        >
          <Image source={{ uri: data.image }} style={styles.avatar} />
        </Box>
      </LinearGradient>
      <Text fontSize={FontSize.EXTRA_SMALL} align={'center'}>
        {data.name}
      </Text>
    </Box>
  );
};

const FriendsInvestedList: FC<SocialProofProps> = ({ style }) => {
  const { colors } = useTheme();
  const { i18n } = useLingui();

  const renderItem = ({ item }: { item: User }) => (
    <FriendsInvestedItem data={item} />
  );

  const renderListFooterComponent = () => {
    return (
      <Box boxSize={AVATAR_SIZE} marginTop={3} marginX={Spacing.BASE}>
        <Box
          backgroundColor={colors.accent}
          width={'100%'}
          height={'100%'}
          borderRadius={GRADIENT_WRAPPER_SIZE / 2}
          justifyContent={'center'}
          alignItems={'center'}
        >
          <Text fontSize={FontSize.MEDIUM} fontWeight={'medium'}>
            +9
          </Text>
        </Box>
      </Box>
    );
  };

  return (
    <Box
      backgroundColor={colors.card}
      borderRadius={BorderRadius.XLARGE}
      paddingY={Spacing.PADDING}
      style={style}
      gap={Spacing.BASE}
    >
      <Text
        fontSize={FontSize.BASE}
        color={colors.textSecondary}
        style={styles.title}
      >
        {i18n._(msg`People you know invested`)}
      </Text>
      <FlatList
        horizontal={true}
        data={FRIENDS_INVESTED_DATA}
        renderItem={renderItem}
        style={styles.listItem}
        ListFooterComponent={renderListFooterComponent}
        showsHorizontalScrollIndicator={false}
      />
    </Box>
  );
};

const styles = StyleSheet.create({
  title: {
    paddingHorizontal: Spacing.PADDING,
  },
  listItem: {
    paddingHorizontal: Spacing.PADDING,
  },
  avatar: {
    width: AVATAR_SIZE,
    height: AVATAR_SIZE,
    borderRadius: AVATAR_SIZE / 2,
  },
  gradientWrapper: {
    width: GRADIENT_WRAPPER_SIZE,
    height: GRADIENT_WRAPPER_SIZE,
    borderRadius: GRADIENT_WRAPPER_SIZE / 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default FriendsInvestedList;
