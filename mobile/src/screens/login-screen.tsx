import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { AuthShell } from '../components/auth-shell';
import { Button } from '../components/button';
import { TextField } from '../components/text-field';
import { colors } from '../theme';

type LoginScreenProps = {
  onLogin: (email: string, password: string) => void;
  onShowSignup: () => void;
  isSubmitting?: boolean;
  errorMessage?: string;
};

export function LoginScreen({
  onLogin,
  onShowSignup,
  isSubmitting = false,
  errorMessage,
}: LoginScreenProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const emailError = submitted && !email.trim() ? 'Email is required.' : undefined;
  const passwordError = submitted && !password ? 'Password is required.' : undefined;

  const submit = () => {
    setSubmitted(true);

    if (!email.trim() || !password) {
      return;
    }

    onLogin(email.trim(), password);
  };

  return (
    <AuthShell
      description="See what people are sharing and join the conversation."
      title="Sign in to Techzu"
    >
      <View style={styles.form}>
        <TextField
          autoComplete="email"
          error={emailError}
          keyboardType="email-address"
          label="Email"
          onChangeText={setEmail}
          placeholder="you@example.com"
          value={email}
        />
        <TextField
          autoComplete="password"
          error={passwordError}
          label="Password"
          onChangeText={setPassword}
          placeholder="Enter your password"
          secureTextEntry
          value={password}
        />
        {errorMessage ? <Text style={styles.error}>{errorMessage}</Text> : null}
        <Button isLoading={isSubmitting} onPress={submit}>
          Sign in
        </Button>
      </View>
      <View style={styles.switchRow}>
        <Text style={styles.switchText}>New here?</Text>
        <Button onPress={onShowSignup} variant="ghost">
          Create an account
        </Button>
      </View>
    </AuthShell>
  );
}

const styles = StyleSheet.create({
  form: {
    gap: 16,
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  switchText: {
    color: colors.muted,
    fontSize: 15,
  },
  error: {
    color: colors.danger,
    fontSize: 14,
    lineHeight: 20,
  },
});
