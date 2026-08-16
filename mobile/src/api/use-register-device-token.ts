import { useMutation } from '@tanstack/react-query';

import { apiRequest } from './client';

export function useRegisterDeviceToken() {
  return useMutation({
    mutationFn: ({ token, platform }: { token: string; platform: 'android' | 'ios' }) =>
      apiRequest<void>('/notifications/token', {
        method: 'PUT',
        body: { token, platform },
      }),
  });
}

