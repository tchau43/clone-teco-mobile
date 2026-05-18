import { Stack } from 'expo-router';
import React from 'react';

export default function AuthLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="sign-in"
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="phone-number-login"
        options={{ headerShown: false }}
      />
      <Stack.Screen name="sign-up-email" options={{ headerShown: false }} />
      <Stack.Screen name="confirm-otp" options={{ headerShown: false }} />
      <Stack.Screen
        name="verification-success"
        options={{ headerShown: false }}
      />
      <Stack.Screen name="(kyc)" options={{ headerShown: false }} />
    </Stack>
  );
}
