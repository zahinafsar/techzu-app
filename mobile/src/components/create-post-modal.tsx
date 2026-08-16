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
import { SafeAreaView } from 'react-native-safe-area-context';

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
    <Modal animationType="slide" onRequestClose={onClose} transparent visible={visible}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.overlay}
      >
        <Pressable accessibilityLabel="Close create post" onPress={onClose} style={styles.backdrop} />
        <SafeAreaView edges={['bottom']} style={styles.modal}>
          <View style={styles.handle} />
          <View style={styles.header}>
            <Text style={styles.title}>Create post</Text>
            <Pressable
              accessibilityLabel="Close"
              accessibilityRole="button"
              onPress={onClose}
              style={({ pressed }) => [styles.closeButton, pressed && styles.pressed]}
            >
              <X color={colors.muted} size={20} strokeWidth={2.25} />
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
          {errorMessage ? <Text style={styles.error}>{errorMessage}</Text> : null}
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
        </SafeAreaView>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(15, 20, 25, 0.5)',
  },
  modal: {
    width: '100%',
    maxWidth: 680,
    alignSelf: 'center',
    gap: 18,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    backgroundColor: colors.background,
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 12,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: -6 },
    shadowOpacity: 0.12,
    shadowRadius: 18,
    elevation: 18,
  },
  handle: {
    width: 42,
    height: 5,
    alignSelf: 'center',
    borderRadius: 3,
    backgroundColor: colors.muted,
    opacity: 0.25,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    color: colors.text,
    fontSize: 19,
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  closeButton: {
    width: 38,
    height: 38,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 19,
    backgroundColor: colors.surface,
  },
  pressed: {
    opacity: 0.6,
  },
  input: {
    minHeight: 180,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 18,
    backgroundColor: colors.surface,
    color: colors.text,
    fontSize: 18,
    lineHeight: 26,
    paddingHorizontal: 16,
    paddingVertical: 15,
    textAlignVertical: 'top',
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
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
    minHeight: 44,
    paddingHorizontal: 26,
  },
  error: {
    color: colors.danger,
    fontSize: 14,
  },
});
