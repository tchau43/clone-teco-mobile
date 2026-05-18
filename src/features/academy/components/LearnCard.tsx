import React, { FC } from 'react';
import { StyleSheet, Image } from 'react-native';

import HeartIcon from '@/assets/icons/HeartIcon';
import HeartOutlineIcon from '@/assets/icons/HeartOutlineIcon';
import { Box } from '@/components/common/Layout';
import Text from '@/components/common/Text';
import { brandColors } from '@/theme/colors';
import { FontSize } from '@/theme/fonts';
import { Spacing } from '@/theme/spacing';

type LearnCardProps = {
  title: string;
  description: string;
  image: string;
  likes: number;
  isLiked?: boolean;
  onPress?: () => void;
  onLike?: () => void;
};

const LearnCard: FC<LearnCardProps> = ({
  title,
  description,
  image,
  likes,
  isLiked = false,
  onPress,
  onLike,
}) => {
  return (
    <Box onPress={onPress} style={styles.container}>
      <Box px={Spacing.BASE} pt={Spacing.BASE} gap={4}>
        <Image
          source={{ uri: image }}
          style={styles.image}
          resizeMode="cover"
        />
        <Text fontSize={FontSize.MEDIUM} fontWeight="medium" numberOfLines={1}>
          {title}
        </Text>
        <Text
          fontSize={FontSize.SMALL}
          fontWeight="normal"
          color={brandColors.mediumGray}
          numberOfLines={1}
        >
          {description}
        </Text>
      </Box>

      <Box
        px={Spacing.BASE}
        pb={Spacing.BASE}
        pt={Spacing.BASE / 2}
        flexDirection="row"
        alignItems="center"
        gap={4}
      >
        <Box onPress={onLike}>
          {isLiked ? (
            <HeartOutlineIcon size={16} color={brandColors.red} />
          ) : (
            <HeartIcon size={16} color={brandColors.mediumGray} />
          )}
        </Box>
        <Text
          fontSize={FontSize.SMALL}
          fontWeight="normal"
          color={isLiked ? brandColors.red : brandColors.mediumGray}
        >
          {likes}
        </Text>
      </Box>
    </Box>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: brandColors.white,
    borderRadius: Spacing.RADIUS * 1.5,
    overflow: 'hidden',
    flex: 1,
  },
  image: {
    width: '100%',
    height: 100,
    backgroundColor: brandColors.gray,
    borderRadius: Spacing.BASE,
  },
});

export default LearnCard;
