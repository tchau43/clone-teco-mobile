import { useTheme } from '@react-navigation/native';
import React from 'react';
import { StyleProp, ViewStyle } from 'react-native';

import Check from '@/assets/icons/Check';
import { Box } from '@/components/common/Layout';
import type { BoxProps } from '@/components/common/Layout/types/BoxProps';

export interface CheckboxProps extends Omit<BoxProps, 'onPress' | 'children'> {
  checked: boolean;
  onPress: (checked: boolean) => void;
  children?: React.ReactNode | ((checked: boolean) => React.ReactNode);
  size?: number;
  borderRadius?: number;
  spacing?: number;
  style?: StyleProp<ViewStyle>;
  checkboxStyle?: StyleProp<ViewStyle>;
  disabled?: boolean;
}

const Checkbox: React.FC<CheckboxProps> = ({
  checked,
  onPress,
  children,
  size = 24,
  borderRadius = 4,
  spacing = 12,
  style,
  checkboxStyle,
  disabled = false,
  ...pressableProps
}) => {
  const { colors } = useTheme();

  const handlePress = () => {
    if (!disabled) {
      onPress(!checked);
    }
  };

  const activeColor = colors.success;

  return (
    <Box
      flexDirection="row"
      alignItems="center"
      style={style}
      onPress={handlePress}
      {...pressableProps}
    >
      <Box
        width={size}
        height={size}
        borderRadius={borderRadius}
        borderWidth={1}
        borderColor={checked ? activeColor : '#E5E5E5'}
        backgroundColor={checked ? activeColor : 'transparent'}
        alignItems="center"
        justifyContent="center"
        mr={spacing}
        style={checkboxStyle}
        opacity={disabled ? 0.5 : 1}
      >
        {checked && <Check size={size * 0.67} color="white" />}
      </Box>
      {children && (
        <Box flex={1}>
          {typeof children === 'function' ? children(checked) : children}
        </Box>
      )}
    </Box>
  );
};

export default Checkbox;
