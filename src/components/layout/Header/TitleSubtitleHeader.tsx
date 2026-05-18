import { memo } from 'react';

import { Box } from '@/components/common/Layout';
import {
  DetailHeader,
  HeaderTitle,
  HeaderSubtitle,
} from '@/components/layout/Header/index';

export interface TitleSubtitleHeaderProps {
  title: string;
  subtitle: string;
}

export const TitleSubtitleHeader = memo<TitleSubtitleHeaderProps>(
  function TitleSubtitleHeader({ title, subtitle }) {
    return (
      <DetailHeader
        centerContent={
          <Box alignItems="center">
            <HeaderTitle title={title} />
            <HeaderSubtitle text={subtitle} />
          </Box>
        }
      />
    );
  }
);

export default TitleSubtitleHeader;
