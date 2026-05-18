import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

import { IconProps } from '../types';

const AcademyFilledIcon = ({
  size = 24,
  color = '#FFFFFF',
  ...rest
}: IconProps) => (
  <Svg width={size} height={size} fill="none" {...rest}>
    <Path
      fill={color}
      d="M21.75 12a9.76 9.76 0 0 0-9.746-9.75L12 2.247l-.004.003a9.75 9.75 0 0 0 0 19.5l.004.003.004-.003A9.76 9.76 0 0 0 21.75 12Zm-1.535-.75H16.48c-.15-2.778-1.126-5.345-2.766-7.32a8.268 8.268 0 0 1 6.502 7.32Zm-11.19 1.5h5.95c-.17 2.696-1.246 5.222-2.975 6.979-1.73-1.757-2.806-4.283-2.976-6.979Zm0-1.5C9.193 8.554 10.27 6.028 12 4.271c1.73 1.757 2.806 4.283 2.976 6.979H9.024Zm4.688 8.82c1.64-1.975 2.617-4.542 2.766-7.32h3.736a8.268 8.268 0 0 1-6.502 7.32Z"
    />
  </Svg>
);

export default AcademyFilledIcon;
