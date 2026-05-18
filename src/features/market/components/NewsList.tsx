import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';
import { useTheme } from '@react-navigation/native';
import React from 'react';
import type { ViewStyle } from 'react-native';

import { Box } from '@/components/common/Layout';
import Text from '@/components/common/Text';
import { FontSize } from '@/theme/fonts';
import { Spacing } from '@/theme/spacing';


import NewsItem from './NewsItem';
import type { NewsItemData } from './NewsItem';

interface NewsListProps {
  news: NewsItemData[];
  onNewsPress?: (url: string) => void;
  style?: ViewStyle;
}

const NewsList: React.FC<NewsListProps> = ({ news, onNewsPress, style }) => {
  const { colors } = useTheme();
  const { i18n } = useLingui();

  if (news.length === 0) {
    return (
      <Box padding={Spacing.PADDING} alignItems="center" style={style}>
        <Text
          fontSize={FontSize.MEDIUM}
          fontWeight="normal"
          color={colors.textSecondary}
        >
          {i18n._(msg`No news available`)}
        </Text>
      </Box>
    );
  }

  return (
    <Box gap={Spacing.GAP} style={style}>
      {news.map(item => (
        <NewsItem
          key={item.id}
          item={item}
          onPress={() => onNewsPress?.(item.url)}
        />
      ))}
    </Box>
  );
};

export default NewsList;
