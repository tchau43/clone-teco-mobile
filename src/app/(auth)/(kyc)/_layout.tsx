import { Stack } from 'expo-router';
import React from 'react';

export default function KYCLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="customer-profile" options={{ headerShown: false }} />
      <Stack.Screen name="intro/[type]" options={{ headerShown: false }} />
      <Stack.Screen
        name="investment-profile"
        options={{ headerShown: false }}
      />
      <Stack.Screen name="review-agreements" options={{ headerShown: false }} />
    </Stack>
  );
}
