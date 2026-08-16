import { useEffect } from 'react';
import { Platform } from 'react-native';

import { useRegisterDeviceToken } from '../api/use-register-device-token';
import { registerForNotifications } from './register-notifications';

const notificationsEnabledValue = process.env.EXPO_PUBLIC_NOTIFICATIONS_ENABLED;

if (
  notificationsEnabledValue !== undefined &&
  notificationsEnabledValue !== 'true' &&
  notificationsEnabledValue !== 'false'
) {
  throw new Error('EXPO_PUBLIC_NOTIFICATIONS_ENABLED must be true or false when provided.');
}

const notificationsEnabled = notificationsEnabledValue === 'true';

export function useNotifications(userId: string | undefined) {
  const { mutate } = useRegisterDeviceToken();

  useEffect(() => {
    if (!notificationsEnabled || !userId || (Platform.OS !== 'android' && Platform.OS !== 'ios')) {
      return;
    }

    void registerForNotifications().then((token) => {
      if (token) {
        mutate({ token, platform: Platform.OS as 'android' | 'ios' });
      }
    });
  }, [mutate, userId]);
}

