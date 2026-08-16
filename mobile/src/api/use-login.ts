import { useMutation } from '@tanstack/react-query';

import { useAuth } from '../state/auth-context';
import { apiRequest } from './client';
import type { AuthSession, LoginInput } from './types';

export function useLogin() {
  const { signIn } = useAuth();

  return useMutation({
    mutationFn: (input: LoginInput) =>
      apiRequest<AuthSession>('/auth/login', {
        method: 'POST',
        body: input,
        authenticated: false,
      }),
    onSuccess: signIn,
  });
}

