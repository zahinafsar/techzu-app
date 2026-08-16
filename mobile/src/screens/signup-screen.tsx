import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { AuthShell } from '../components/auth-shell';
import { Button } from '../components/button';
import { TextField } from '../components/text-field';
import { colors } from '../theme';

type SignupScreenProps = {
  onSignup: (name: string, username: string, email: string, password: string) => void;
  onShowLogin: () => void;
  isSubmitting?: boolean;
  errorMessage?: string;
};

export function SignupScreen({
  onSignup,
  onShowLogin,
  isSubmitting = false,
  errorMessage,
}: SignupScreenProps) {
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const submit = () => {
    setSubmitted(true);

    if (!name.trim() || !username.trim() || !email.trim() || password.length < 8) {
      return;
    }

    onSignup(name.trim(), username.trim(), email.trim(), password);
  };

  return (
    <AuthShell description="Create your profile and start posting in a few seconds." title="Join Techzu">
      <View style={styles.form}>
        <TextField
          error={submitted && !name.trim() ? 'Name is required.' : undefined}
          label="Name"
          onChangeText={setName}
          placeholder="Your name"
          value={name}
        />
        <TextField
          error={submitted && !username.trim() ? 'Username is required.' : undefined}
          label="Username"
          onChangeText={setUsername}
          placeholder="username"
          value={username}
        />
        <TextField
          error={submitted && !email.trim() ? 'Email is required.' : undefined}
          keyboardType="email-address"
          label="Email"
          onChangeText={setEmail}
          placeholder="you@example.com"
          value={email}
        />
        <TextField
          error={submitted && password.length < 8 ? 'Use at least 8 characters.' : undefined}
          label="Password"
          onChangeText={setPassword}
          placeholder="At least 8 characters"
          secureTextEntry
          value={password}
        />
        {errorMessage ? <Text style={styles.error}>{errorMessage}</Text> : null}
        <Button isLoading={isSubmitting} onPress={submit}>
          Create account
        </Button>
      </View>
      <View style={styles.switchRow}>
        <Text style={styles.switchText}>Already have an account?</Text>
        <Button onPress={onShowLogin} variant="ghost">
          Sign in
        </Button>
      </View>
    </AuthShell>
  );
}

const styles = StyleSheet.create({
  form: {
    gap: 14,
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
