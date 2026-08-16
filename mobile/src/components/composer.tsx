import { Send } from 'lucide-react-native';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { colors } from '../theme';
import { Avatar } from './avatar';

type ComposerProps = {
  name: string;
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  isSubmitting?: boolean;
};

export function Composer({
  name,
  value,
  onChange,
  onSubmit,
  isSubmitting = false,
}: ComposerProps) {
  const remaining = 280 - value.length;
  const disabled = value.trim().length === 0 || remaining < 0 || isSubmitting;

  return (
    <View style={styles.composer}>
      <Avatar name={name} />
      <View style={styles.body}>
        <TextInput
          accessibilityLabel="Post content"
          maxLength={300}
          multiline
          onChangeText={onChange}
          placeholder="What's happening?"
          placeholderTextColor={colors.muted}
          selectionColor={colors.primary}
          style={styles.input}
          value={value}
        />
        <View style={styles.footer}>
          <Text style={[styles.remaining, remaining < 0 && styles.overLimit]}>{remaining}</Text>
          <Pressable
            accessibilityLabel="Publish post"
            accessibilityRole="button"
            disabled={disabled}
            onPress={onSubmit}
            style={({ pressed }) => [
              styles.postButton,
              pressed && styles.postButtonPressed,
              disabled && styles.postButtonDisabled,
            ]}
          >
            <Send color={colors.white} size={17} strokeWidth={2.5} />
            <Text style={styles.postButtonText}>Post</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  composer: {
    flexDirection: 'row',
    gap: 12,
    padding: 16,
    borderBottomColor: colors.border,
    borderBottomWidth: 1,
    backgroundColor: colors.background,
  },
  body: {
    flex: 1,
    gap: 12,
  },
  input: {
    minHeight: 74,
    color: colors.text,
    fontSize: 19,
    lineHeight: 26,
    padding: 0,
    textAlignVertical: 'top',
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: 12,
  },
  remaining: {
    color: colors.muted,
    fontSize: 12,
  },
  overLimit: {
    color: colors.danger,
  },
  postButton: {
    minHeight: 38,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    borderRadius: 999,
    backgroundColor: colors.primary,
    paddingHorizontal: 17,
  },
  postButtonPressed: {
    backgroundColor: colors.primaryPressed,
  },
  postButtonDisabled: {
    opacity: 0.45,
  },
  postButtonText: {
    color: colors.white,
    fontSize: 14,
    fontWeight: '700',
  },
});

