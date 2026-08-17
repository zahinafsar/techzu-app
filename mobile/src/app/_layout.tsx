import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { useNotifications } from '../notifications/use-notifications';
import { AppProviders } from '../state/app-providers';
import { useAuth } from '../state/auth-context';
import { colors } from '../theme';

function AppStack() {
  const { session } = useAuth();
  useNotifications(session?.user.id);

  return (
    <>
      <StatusBar backgroundColor={colors.background} style="dark" />
      <Stack
        screenOptions={{
          animation: 'slide_from_right',
          contentStyle: { backgroundColor: colors.background },
          headerShown: false,
        }}
      >
        <Stack.Screen name="index" />
        <Stack.Screen name="comments/[postId]" />
      </Stack>
    </>
  );
}

export default function RootLayout() {
  return (
    <AppProviders>
      <AppStack />
    </AppProviders>
  );
}
