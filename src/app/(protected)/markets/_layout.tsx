import { Stack } from 'expo-router';
import React from 'react';

const MarketsLayout = () => {
  return (
    <Stack>
      <Stack.Screen name="my-portfolio" options={{ headerShown: false }} />
      <Stack.Screen name="[id]/index" options={{ headerShown: false }} />
      <Stack.Screen name="[id]/order" options={{ headerShown: false }} />
      <Stack.Screen name="[id]/review" options={{ headerShown: false }} />
    </Stack>
  );
};

export default MarketsLayout;
