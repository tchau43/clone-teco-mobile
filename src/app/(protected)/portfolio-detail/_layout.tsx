import { Stack } from 'expo-router';
import React from 'react';

export default function PortfolioDetailLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="stocks" />
      <Stack.Screen name="cash" />
    </Stack>
  );
}
