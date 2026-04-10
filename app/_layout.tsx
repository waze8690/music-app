import React from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AppProvider } from '../src/store/appStore';

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <AppProvider>
        <StatusBar style="dark" />
        <Stack screenOptions={{ headerShown: false, animation: 'slide_from_right' }}>
          <Stack.Screen name="index" />
          <Stack.Screen name="onboarding/genre" />
          <Stack.Screen name="onboarding/mood" />
          <Stack.Screen name="onboarding/artists" />
          <Stack.Screen name="onboarding/time" />
          <Stack.Screen name="(tabs)" options={{ animation: 'fade' }} />
          <Stack.Screen name="send" options={{ presentation: 'modal', animation: 'slide_from_bottom' }} />
          <Stack.Screen name="receive" options={{ presentation: 'modal', animation: 'slide_from_bottom' }} />
          <Stack.Screen name="received-detail" />
        </Stack>
      </AppProvider>
    </SafeAreaProvider>
  );
}
