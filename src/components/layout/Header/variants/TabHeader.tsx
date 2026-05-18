import React from 'react';
import type { ReactNode } from 'react';

import Box from '@/components/common/Layout';
import { Spacing } from '@/theme/spacing';

import BaseHeader from '../BaseHeader';
import HeaderAvatar from '../elements/HeaderAvatar';
import HeaderIconButton from '../elements/HeaderIconButton';

export interface HeaderAction {
  key: string;
  icon: ReactNode;
  onPress?: () => void;
  size?: number;
  badge?: ReactNode;
}

export interface TabHeaderProps {
  avatarUri?: string;
  onAvatarPress?: () => void;
  leftContent?: ReactNode;
  actions?: HeaderAction[];
  rightContent?: ReactNode;
}

const TabHeader: React.FC<TabHeaderProps> = ({
  avatarUri = 'https://imgv3.fotor.com/images/gallery/cool-male-headshot-generated-in-fotor-ai-headshot-generator.jpg',
  onAvatarPress,
  leftContent,
  actions,
  rightContent,
}) => {
  const left = leftContent || <HeaderAvatar uri={avatarUri} onPress={onAvatarPress} />;
  let right: ReactNode = null;
  if (rightContent) {
    right = rightContent;
  } else if (actions && actions.length > 0) {
    right = (
      <Box flexDirection="row" alignItems="center" gap={Spacing.GAP}>
        {actions.map(action => (
          <Box key={action.key} position="relative">
            <HeaderIconButton
              icon={action.icon}
              onPress={action.onPress}
              size={action.size}
            />
            {action.badge}
          </Box>
        ))}
      </Box>
    );
  }

  return <BaseHeader left={left} right={right} />;
};

export default TabHeader;
