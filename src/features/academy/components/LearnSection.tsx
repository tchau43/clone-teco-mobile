import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';
import React, { FC } from 'react';
import { StyleSheet, FlatList } from 'react-native';

import { Box } from '@/components/common/Layout';
import Text from '@/components/common/Text';
import { brandColors } from '@/theme/colors';
import { FontSize } from '@/theme/fonts';
import { Spacing } from '@/theme/spacing';

import LearnCard from './LearnCard';


export type LearnItem = {
  id: string;
  title: string;
  description: string;
  image: any;
  likes: number;
  isLiked?: boolean;
};

type LearnSectionProps = {
  items: LearnItem[];
  onCardPress?: (item: LearnItem) => void;
  onLike?: (item: LearnItem) => void;
};

const LearnSection: FC<LearnSectionProps> = ({
  items,
  onCardPress,
  onLike,
}) => {
  const { i18n } = useLingui();
  const renderItem = ({ item }: { item: LearnItem }) => (
    <Box style={styles.cardWrapper}>
      <LearnCard
        title={item.title}
        description={item.description}
        image={item.image}
        likes={item.likes}
        isLiked={item.isLiked}
        onPress={() => onCardPress?.(item)}
        onLike={() => onLike?.(item)}
      />
    </Box>
  );

  return (
    <Box gap={Spacing.PADDING}>
      <Text
        fontSize={FontSize.SMALL}
        fontWeight="normal"
        color={brandColors.mediumGray}
      >
        {i18n._(msg`LEARN`)}
      </Text>

      <FlatList
        data={items}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        showsVerticalScrollIndicator={false}
        scrollEnabled={false}
      />
    </Box>
  );
};

const styles = StyleSheet.create({
  row: {
    justifyContent: 'space-between',
    marginBottom: Spacing.PADDING,
  },
  cardWrapper: {
    width: '48%',
  },
});

export default LearnSection;
