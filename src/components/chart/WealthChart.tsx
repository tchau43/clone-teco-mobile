import { useTheme } from '@react-navigation/native';
import SkiaChart, { SkiaRenderer } from '@wuba/react-native-echarts/skiaChart';
import { LineChart } from 'echarts/charts';
import { GridComponent } from 'echarts/components';
import * as echarts from 'echarts/core';
import React, { useRef, useEffect, useState, useMemo, useCallback } from 'react';
import { Dimensions, type StyleProp, type ViewStyle } from 'react-native';


import Box from '@/components/common/Layout';
import type { AssetBar } from '@/features/market/types';

import TimeframeSelector, { type Timeframe } from './TimeframeSelector';

echarts.use([GridComponent, SkiaRenderer, LineChart]);

interface WealthChartProps {
  data?: AssetBar[];
  initialTimeframe?: Timeframe;
  timeframeOptions?: Timeframe[];
  onTimeframeChange?: (timeframe: Timeframe) => void;
  width?: number;
  height?: number;
  showTimeframeSelector?: boolean;
  style?: StyleProp<ViewStyle>;
}

const { width: screenWidth } = Dimensions.get('window');

const WealthChartComponent: React.FC<WealthChartProps> = ({
  data,
  initialTimeframe = '1M',
  timeframeOptions,
  onTimeframeChange,
  width = screenWidth,
  height = 200,
  showTimeframeSelector = true,
  style,
}) => {
  const chartRef = useRef<any>(null);
  const [selectedTimeframe, setSelectedTimeframe] =
    useState<Timeframe>(initialTimeframe);
  const { colors } = useTheme();

  const chartData = useMemo(() => {
    if (!data || data.length === 0) return [];
    return data.map(bar => bar.close);
  }, [data]);

  const chartOptions = useMemo(() => {
    if (chartData.length === 0) return null;

    const minValue = Math.min(...chartData);
    const maxValue = Math.max(...chartData);
    const padding = (maxValue - minValue) * 0.2;

    return {
      grid: {
        left: 0,
        right: 0,
        top: 30,
        bottom: 20,
        containLabel: true,
      },
      xAxis: {
        type: 'category',
        show: false,
        boundaryGap: false,
      },
      yAxis: {
        type: 'value',
        show: false,
        min: minValue - padding,
        max: maxValue + padding * 1.5,
      },
      series: [
        {
          data: chartData,
          type: 'line',
          smooth: true,
          symbol: 'none',
          lineStyle: {
            color: colors.chartLine,
            width: 2,
          },
          areaStyle: {
            color: {
              type: 'linear',
              x: 0,
              y: 0,
              x2: 0,
              y2: 1,
              colorStops: [
                {
                  offset: 0,
                  color: colors.chartGradientStart,
                },
                {
                  offset: 1,
                  color: colors.chartGradientEnd,
                },
              ],
            },
          },
        },
      ],
    };
  }, [chartData, colors]);

  useEffect(() => {
    let chart: echarts.ECharts | null = null;
    if (chartRef.current && chartOptions) {
      chart = echarts.init(chartRef.current, 'light', {
        renderer: 'svg',
        width,
        height,
      });

      chart.setOption(chartOptions);
    }
    return () => chart?.dispose();
  }, [chartOptions, width, height]);

  const handleTimeframeChange = useCallback((timeframe: Timeframe) => {
    setSelectedTimeframe(timeframe);
    onTimeframeChange?.(timeframe);
  }, [onTimeframeChange]);

  return (
    <Box w="100%" style={style}>
      <Box w={width} h={height}>
        <SkiaChart ref={chartRef} />
      </Box>

      {showTimeframeSelector && (
        <TimeframeSelector
          selected={selectedTimeframe}
          onSelect={handleTimeframeChange}
          options={timeframeOptions}
          fullWidth={true}
        />
      )}
    </Box>
  );
};

WealthChartComponent.displayName = 'WealthChart';

export const WealthChart = React.memo(WealthChartComponent);

export default WealthChart;
