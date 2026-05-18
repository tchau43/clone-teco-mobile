import { Stack } from 'expo-router';

export default function CashLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="transaction" />
      <Stack.Screen name="payment-method" />
      <Stack.Screen name="add-bank-account" />
      <Stack.Screen name="bank-account" />
      <Stack.Screen name="review" />
      <Stack.Screen name="confirm-otp" />
      <Stack.Screen name="transfer-sent" />
    </Stack>
  );
}
