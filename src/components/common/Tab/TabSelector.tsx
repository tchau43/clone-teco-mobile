import { useTheme } from '@react-navigation/native';
import React from 'react';
import { Pressable, StyleSheet } from 'react-native';
import type { StyleProp, ViewStyle } from 'react-native';

import Box from '@/components/common/Layout';
import Text from '@/components/common/Text';
import { BorderRadius } from '@/theme/borderRadius';
import { FontSize } from '@/theme/fonts';
import { Spacing } from '@/theme/spacing';


interface TabSelectorProps {
  tabs: string[];
  selectedIndex: number;
  onSelect: (index: number) => void;
  backgroundColor?: string;
  style?: StyleProp<ViewStyle>;
  fullWidth?: boolean;
}

const TabSelector: React.FC<TabSelectorProps> = ({
  tabs,
  selectedIndex,
  onSelect,
  backgroundColor,
  style,
  fullWidth = true,
}) => {
  const { colors } = useTheme();
  const bgColor = backgroundColor || 'transparent';

  return (
    <Box
      flexDirection="row"
      backgroundColor={bgColor}
      padding={4}
      rounded={BorderRadius.FULL}
      gap={4}
      style={style}
    >
      {tabs.map((tab, index) => {
        const isSelected = index === selectedIndex;

        return (
          <Pressable
            key={tab}
            onPress={() => onSelect(index)}
            style={[
              styles.tab,
              fullWidth && styles.tabFullWidth,
              isSelected && {
                backgroundColor: colors.text,
                borderRadius: BorderRadius.FULL,
              },
            ]}
          >
            <Text
              color={isSelected ? colors.background : colors.text}
              fontSize={FontSize.SMALL}
              fontWeight="normal"
            >
              {tab}
            </Text>
          </Pressable>
        );
      })}
    </Box>
  );
};

const styles = StyleSheet.create({
  tab: {
    paddingVertical: Spacing.RADIUS,
    paddingHorizontal: Spacing.PADDING,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabFullWidth: {
    flex: 1,
  },
});

export default TabSelector;
