import React, { useState, useCallback, useRef } from 'react';
import {
  StyleSheet,
  type ViewStyle,
  useWindowDimensions,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
  ScrollView,
  View,
} from 'react-native';

import Box from '@/components/common/Layout';
import { Spacing } from '@/theme/spacing';

import TabSelector from './TabSelector';

export interface TabScene {
  key: string;
  label: string;
  component: React.ReactElement;
}

interface TabPagerViewProps {
  tabs: string[];
  scenes: React.ReactElement[];
  tabStyle?: ViewStyle;
  fullWidth?: boolean;
  initialPage?: number;
  onPageChange?: (index: number) => void;
  sceneContainerStyle?: ViewStyle;
}

function TabPagerView({
  tabs,
  scenes,
  tabStyle,
  fullWidth = true,
  initialPage = 0,
  onPageChange,
  sceneContainerStyle,
}: TabPagerViewProps) {
  const [index, setIndex] = useState(initialPage);
  const scrollViewRef = useRef<ScrollView>(null);
  const { width } = useWindowDimensions();

  const handleTabChange = useCallback(
    (newIndex: number) => {
      setIndex(newIndex);
      scrollViewRef.current?.scrollTo({
        x: newIndex * width,
        animated: true,
      });
      onPageChange?.(newIndex);
    },
    [width, onPageChange]
  );

  const handleScroll = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      const scrollPosition = event.nativeEvent.contentOffset.x;
      const newIndex = Math.round(scrollPosition / width);
      if (newIndex !== index && newIndex >= 0 && newIndex < scenes.length) {
        setIndex(newIndex);
        onPageChange?.(newIndex);
      }
    },
    [width, index, scenes.length, onPageChange]
  );

  return (
    <Box>
      <TabSelector
        style={[styles.tabSelector, tabStyle]}
        tabs={tabs}
        selectedIndex={index}
        onSelect={handleTabChange}
        fullWidth={fullWidth}
      />
      <ScrollView
        ref={scrollViewRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={handleScroll}
        scrollEventThrottle={16}
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
      >
        {scenes.map((scene, sceneIndex) => (
          <View
            key={sceneIndex}
            style={[styles.sceneContainer, { width }, sceneContainerStyle]}
          >
            {scene}
          </View>
        ))}
      </ScrollView>
    </Box>
  );
}

const styles = StyleSheet.create({
  tabSelector: {
    paddingHorizontal: Spacing.PADDING,
  },
  scrollView: {
    flexGrow: 0,
    flexShrink: 0,
  },
  scrollContent: {
    flexDirection: 'row',
  },
  sceneContainer: {
    flexGrow: 0,
    flexShrink: 0,
  },
});

export default TabPagerView;
