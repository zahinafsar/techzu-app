import { useMutation } from '@tanstack/react-query';

import { useAuth } from '../state/auth-context';
import { apiRequest } from './client';
import type { AuthSession, SignupInput } from './types';

export function useSignup() {
  const { signIn } = useAuth();

  return useMutation({
    mutationFn: (input: SignupInput) =>
      apiRequest<AuthSession>('/auth/signup', {
        method: 'POST',
        body: input,
        authenticated: false,
      }),
    onSuccess: signIn,
  });
}

