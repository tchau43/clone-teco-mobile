import { SplashScreen } from 'expo-router';
import React, { Suspense, useEffect } from 'react';

import AsyncFont from '@/components/common/AsyncFont';

const HelveticaNeueBold = require('@/assets/fonts/HelveticaNeue-Bold.ttf');
const HelveticaNeueLight = require('@/assets/fonts/HelveticaNeue-Light.ttf');
const HelveticaNeueMedium = require('@/assets/fonts/HelveticaNeue-Medium.ttf');
const HelveticaNeueRegular = require('@/assets/fonts/HelveticaNeue-Roman.ttf');

function SplashFallback() {
  useEffect(
    () => () => {
      SplashScreen.hideAsync();
    },
    []
  );
  return null;
}

function HelveticaNeueFonts() {
  return (
    <>
      <AsyncFont fontFamily="HelveticaNeue-Light" src={HelveticaNeueLight} />
      <AsyncFont fontFamily="HelveticaNeue-Roman" src={HelveticaNeueRegular} />
      <AsyncFont fontFamily="HelveticaNeue-Medium" src={HelveticaNeueMedium} />
      <AsyncFont fontFamily="HelveticaNeue-Bold" src={HelveticaNeueBold} />
    </>
  );
}

function FontLoader({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<SplashFallback />}>
      <HelveticaNeueFonts />
      {children}
    </Suspense>
  );
}

export default FontLoader;
