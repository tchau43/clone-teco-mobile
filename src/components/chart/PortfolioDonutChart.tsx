import { useTheme } from '@react-navigation/native';
import SkiaChart, { SkiaRenderer } from '@wuba/react-native-echarts/skiaChart';
import { PieChart } from 'echarts/charts';
import { TooltipComponent } from 'echarts/components';
import * as echarts from 'echarts/core';
import React, { useRef, useEffect, useMemo, useCallback } from 'react';
import { StyleSheet, Dimensions } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withDelay,
} from 'react-native-reanimated';

import { Box } from '@/components/common/Layout';
import { Spacing } from '@/theme/spacing';

echarts.use([SkiaRenderer, PieChart, TooltipComponent]);

interface AssetData {
  name: string;
  value: number;
  color: string;
  icon?: React.ReactNode;
}

interface PortfolioDonutChartProps {
  data: AssetData[];
  size?: number;
}

const { width: screenWidth } = Dimensions.get('window');

const ANIMATION_CONFIG = {
  INITIAL_DELAY_MS: 100,
  STAGGER_DELAY_MS: 100,
  SPRING_DAMPING_RATIO: 8,
  SPRING_STIFFNESS: 40,
  ICON_SIZE: 32,
  ICON_RADIUS_RATIO: 0.8,
} as const;

interface IconBadgeProps {
  position: { x: number; y: number; icon: AssetData['icon']; color: string };
  dataItem: AssetData;
  animatedValue: ReturnType<typeof useSharedValue<number>>;
  backgroundColor: string;
}

const IconBadge: React.FC<IconBadgeProps> = React.memo(
  function IconBadge({ position, dataItem, animatedValue, backgroundColor }) {
    const animatedStyle = useAnimatedStyle(() => ({
      opacity: animatedValue.value,
      transform: [{ scale: animatedValue.value }],
    }));

    return (
      <Animated.View
        style={[
          styles.iconBadge,
          {
            left: position.x,
            top: position.y,
            backgroundColor: dataItem.color,
            borderColor: backgroundColor,
          },
          animatedStyle,
        ]}
        accessibilityLabel={`${dataItem.name} portfolio icon`}
        accessibilityRole="image"
      >
        {position.icon}
      </Animated.View>
    );
  }
);

const PortfolioDonutChart: React.FC<PortfolioDonutChartProps> =
  React.memo(function PortfolioDonutChart({ data, size = 280 }) {
    const chartRef = useRef<any>(null);
    const { colors } = useTheme();

    // Hooks must be called at the top level — pre-allocate shared values
    const av0 = useSharedValue(0);
    const av1 = useSharedValue(0);
    const av2 = useSharedValue(0);
    const av3 = useSharedValue(0);
    const av4 = useSharedValue(0);
    const av5 = useSharedValue(0);
    const av6 = useSharedValue(0);
    const av7 = useSharedValue(0);
    const av8 = useSharedValue(0);
    const av9 = useSharedValue(0);
    const animatedValues = [av0, av1, av2, av3, av4, av5, av6, av7, av8, av9];

    const iconPositions = useMemo(() => {
      const total = data.reduce((sum, item) => sum + item.value, 0);
      let currentAngle = -90;

      return data.map(item => {
        const percentage = item.value / total;
        const angle = percentage * 360;
        const middleAngle = currentAngle + angle / 2;
        currentAngle += angle;

        const radian = (middleAngle * Math.PI) / 180;

        const radius = (size / 2) * ANIMATION_CONFIG.ICON_RADIUS_RATIO;
        const x =
          size / 2 + radius * Math.cos(radian) - ANIMATION_CONFIG.ICON_SIZE / 2;
        const y =
          size / 2 + radius * Math.sin(radian) - ANIMATION_CONFIG.ICON_SIZE / 2;

        return {
          x,
          y,
          icon: item.icon,
          color: item.color,
        };
      });
    }, [data, size]);

    const createChartOption = useCallback(() => {
      return {
        tooltip: {
          trigger: 'item',
          padding: [10, 15],
        },
        series: [
          {
            type: 'pie',
            radius: ['30%', '80%'],
            center: ['50%', '50%'],
            padAngle: 4,
            avoidLabelOverlap: false,
            itemStyle: {
              borderRadius: Spacing.BASE,
            },
            label: {
              show: false,
              position: 'center',
            },
            emphasis: {
              label: {
                show: true,
                fontSize: 16,
                fontWeight: 'bold',
                color: colors.textSecondary,
                formatter: function (params: any) {
                  return params.name;
                },
              },
            },
            labelLine: {
              show: false,
            },
            data: data.map(item => ({
              name: item.name,
              value: item.value,
              itemStyle: {
                color: item.color,
              },
            })),
          },
        ],
      };
    }, [data, colors.textSecondary]);

    const initializeChart = useCallback(() => {
      if (!chartRef.current) return null;

      const chart = echarts.init(chartRef.current, 'light', {
        renderer: 'svg',
        width: screenWidth,
        height: size,
      });

      chart.setOption(createChartOption());
      return chart;
    }, [size, createChartOption]);

    const resetAnimations = useCallback(() => {
      animatedValues.forEach(animValue => {
        animValue.value = 0;
      });
    }, [animatedValues]);

    const startStaggeredAnimation = useCallback(() => {
      for (let index = 0; index < data.length; index++) {
        animatedValues[index].value = withDelay(
          index * ANIMATION_CONFIG.STAGGER_DELAY_MS,
          withSpring(1, {
            damping: ANIMATION_CONFIG.SPRING_DAMPING_RATIO,
            stiffness: ANIMATION_CONFIG.SPRING_STIFFNESS,
          })
        );
      }
    }, [animatedValues, data.length]);

    useEffect(() => {
      resetAnimations();

      const timer = setTimeout(() => {
        startStaggeredAnimation();
      }, ANIMATION_CONFIG.INITIAL_DELAY_MS);

      return () => clearTimeout(timer);
    }, [data, resetAnimations, startStaggeredAnimation]);

    useEffect(() => {
      const chart = initializeChart();
      return () => chart?.dispose();
    }, [initializeChart]);

    return (
      <Box
        alignItems="center"
        justifyContent="center"
        width={size}
        height={size}
      >
        <SkiaChart ref={chartRef} />
        {iconPositions.map(
          (pos, index) =>
            pos.icon && (
              <IconBadge
                key={index}
                position={pos}
                dataItem={data[index]}
                animatedValue={animatedValues[index]}
                backgroundColor={colors.background}
              />
            )
        )}
      </Box>
    );
  });

const styles = StyleSheet.create({
  iconBadge: {
    position: 'absolute',
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
});

export default PortfolioDonutChart;
