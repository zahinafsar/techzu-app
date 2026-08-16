import { X } from 'lucide-react-native';
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { colors } from '../theme';
import { Button } from './button';

type CreatePostModalProps = {
  content: string;
  visible: boolean;
  onChange: (value: string) => void;
  onClose: () => void;
  onSubmit: () => void;
  isSubmitting?: boolean;
  errorMessage?: string;
};

export function CreatePostModal({
  content,
  visible,
  onChange,
  onClose,
  onSubmit,
  isSubmitting = false,
  errorMessage,
}: CreatePostModalProps) {
  const remaining = 280 - content.length;
  const disabled = content.trim().length === 0 || remaining < 0;

  return (
    <Modal animationType="fade" onRequestClose={onClose} transparent visible={visible}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.overlay}
      >
        <Pressable accessibilityLabel="Close create post" onPress={onClose} style={styles.backdrop} />
        <View style={styles.modal}>
          <View style={styles.header}>
            <Text style={styles.title}>Create post</Text>
            <Pressable
              accessibilityLabel="Close"
              accessibilityRole="button"
              onPress={onClose}
              style={({ pressed }) => [styles.closeButton, pressed && styles.pressed]}
            >
              <X color={colors.text} size={22} />
            </Pressable>
          </View>
          <TextInput
            autoFocus={visible}
            maxLength={300}
            multiline
            onChangeText={onChange}
            placeholder="Write something..."
            placeholderTextColor={colors.muted}
            selectionColor={colors.primary}
            style={styles.input}
            value={content}
          />
          <View style={styles.footer}>
            <Text style={[styles.remaining, remaining < 0 && styles.overLimit]}>{remaining}</Text>
            <Button
              disabled={disabled}
              isLoading={isSubmitting}
              onPress={onSubmit}
              style={styles.submitButton}
            >
              Post
            </Button>
          </View>
          {errorMessage ? <Text style={styles.error}>{errorMessage}</Text> : null}
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(15, 23, 42, 0.42)',
  },
  modal: {
    width: '100%',
    maxWidth: 520,
    alignSelf: 'center',
    gap: 16,
    borderRadius: 20,
    backgroundColor: colors.background,
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    color: colors.text,
    fontSize: 20,
    fontWeight: '800',
  },
  closeButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20,
  },
  pressed: {
    opacity: 0.6,
  },
  input: {
    minHeight: 150,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 14,
    color: colors.text,
    fontSize: 18,
    lineHeight: 26,
    padding: 14,
    textAlignVertical: 'top',
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: 14,
  },
  remaining: {
    color: colors.muted,
    fontSize: 13,
  },
  overLimit: {
    color: colors.danger,
  },
  submitButton: {
    minHeight: 42,
    paddingHorizontal: 22,
  },
  error: {
    color: colors.danger,
    fontSize: 14,
  },
});
