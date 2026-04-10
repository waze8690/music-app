import * as Notifications from 'expo-notifications';
import * as Device from 'expo-device';
import { Platform } from 'react-native';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export async function requestNotificationPermission(): Promise<boolean> {
  if (!Device.isDevice) return false;

  const { status: existingStatus } = await Notifications.getPermissionsAsync();
  if (existingStatus === 'granted') return true;

  const { status } = await Notifications.requestPermissionsAsync();
  return status === 'granted';
}

export async function scheduleReceiveNotification(
  timeString: string, // "HH:MM"
): Promise<string | null> {
  try {
    const [hours, minutes] = timeString.split(':').map(Number);

    await Notifications.cancelAllScheduledNotificationsAsync();

    const id = await Notifications.scheduleNotificationAsync({
      content: {
        title: 'DailyTune',
        body: '오늘의 한 곡이 도착했어요 🎵',
        sound: true,
      },
      trigger: {
        hour: hours,
        minute: minutes,
        repeats: true,
      } as Notifications.DailyTriggerInput,
    });

    return id;
  } catch {
    return null;
  }
}

export async function cancelAllNotifications(): Promise<void> {
  await Notifications.cancelAllScheduledNotificationsAsync();
}
