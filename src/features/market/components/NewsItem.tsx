import Image from '@d11/react-native-fast-image';
import { useTheme } from '@react-navigation/native';
import React from 'react';

import { Box } from '@/components/common/Layout';
import Text from '@/components/common/Text';
import { FontSize } from '@/theme/fonts';
import { Spacing } from '@/theme/spacing';


import type { AssetNewsArticle } from '../types/news';

export type NewsItemData = AssetNewsArticle;

interface NewsItemProps {
  item: NewsItemData;
  onPress?: () => void;
}

const NewsItem: React.FC<NewsItemProps> = React.memo(
  ({ item, onPress }) => {
    const { colors } = useTheme();

    const formatPublishedTime = (dateString: string) => {
      const date = new Date(dateString);
      const now = new Date();
      const diffMs = now.getTime() - date.getTime();
      const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
      const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

      if (diffHours < 1) {
        return 'Just now';
      } else if (diffHours < 24) {
        return `${diffHours} ${diffHours === 1 ? 'hour' : 'hours'} ago`;
      } else {
        return `${diffDays} ${diffDays === 1 ? 'day' : 'days'} ago`;
      }
    };

    return (
      <Box
        padding={Spacing.BASE / 2}
        backgroundColor={colors.card}
        borderRadius={Spacing.RADIUS * 2}
        onPress={onPress}
        flexDirection="row"
        gap={Spacing.GAP}
      >
        {item.image && (
          <Box width={100} height={90} borderRadius={20} overflow="hidden">
            <Image
              source={{ uri: item.image }}
              style={{ width: 100, height: 90 }}
              resizeMode="cover"
            />
          </Box>
        )}

        <Box
          flex={1}
          gap={4}
          paddingY={Spacing.PADDING}
          paddingRight={Spacing.PADDING}
        >
          <Text
            fontSize={FontSize.MEDIUM}
            fontWeight="medium"
            numberOfLines={2}
          >
            {item.headline}
          </Text>

          <Box
            flexDirection="row"
            justifyContent={'space-between'}
            alignItems="center"
            gap={8}
            mt={'auto'}
          >
            <Text
              fontSize={FontSize.SMALL}
              fontWeight="normal"
              color={colors.primaryDark}
            >
              {item.source}
            </Text>

            <Text
              fontSize={FontSize.EXTRA_SMALL}
              fontWeight="normal"
              color={colors.textSecondary}
            >
              {formatPublishedTime(item.publishedAt)}
            </Text>
          </Box>
        </Box>
      </Box>
    );
  },
  (prevProps, nextProps) => {
    return (
      prevProps.item.id === nextProps.item.id &&
      prevProps.item.headline === nextProps.item.headline &&
      prevProps.item.publishedAt === nextProps.item.publishedAt
    );
  }
);
NewsItem.displayName = 'NewsItem';

export default NewsItem;
