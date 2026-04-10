import AsyncStorage from '@react-native-async-storage/async-storage';
import { v4 as uuidv4 } from 'uuid';

const DEVICE_ID_KEY = '@dailytune:device_id';

let cachedId: string | null = null;

export async function getDeviceId(): Promise<string> {
  if (cachedId) return cachedId;

  const stored = await AsyncStorage.getItem(DEVICE_ID_KEY);
  if (stored) {
    cachedId = stored;
    return stored;
  }

  const newId = uuidv4();
  await AsyncStorage.setItem(DEVICE_ID_KEY, newId);
  cachedId = newId;
  return newId;
}
