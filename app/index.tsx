import React, { useEffect } from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useApp } from '../src/store/appStore';
import { Colors } from '../src/constants/theme';

export default function RootIndex() {
  const { state } = useApp();
  const router = useRouter();

  useEffect(() => {
    if (!state.initialized) return;

    if (!state.profile?.onboardingCompleted) {
      router.replace('/onboarding/genre');
    } else {
      router.replace('/(tabs)/home');
    }
  }, [state.initialized]);

  return (
    <View style={styles.container}>
      <ActivityIndicator color={Colors.primary} size="large" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
