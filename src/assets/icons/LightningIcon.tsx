import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

import { IconProps } from './types';

const LightningIcon = ({
  width = 54,
  height = 88,
  color,
  ...props
}: IconProps) => (
  <Svg width={width} height={height} fill="none" viewBox="0 0 54 88" {...props}>
    <Path
      fill="#7AE673"
      d="M53.118 19.625 38.067 0 20.305 12.208l2.728 23.222L0 48.688l15.051 19.624 15.045 19.625 20.656-46.966-4.468-5.818 6.834-15.528Z"
    />
    <Path
      fill="#EDFF80"
      d="M38.067 0 19.105 5.257 0 48.687l15.045-4.169v23.794l20.656-46.96-8 2.22L38.068 0Z"
    />
    <Path
      fill="#57DF70"
      d="m35.701 21.351 15.051 19.62-20.656 46.966-15.05-19.625L35.7 21.352Z"
    />
  </Svg>
);

export default LightningIcon;
