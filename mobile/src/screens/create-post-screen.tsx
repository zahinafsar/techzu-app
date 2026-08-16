import { ArrowLeft } from 'lucide-react-native';
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '../components/button';
import { colors, layout } from '../theme';

type CreatePostScreenProps = {
  content: string;
  onChange: (value: string) => void;
  onBack: () => void;
  onSubmit: () => void;
  isSubmitting?: boolean;
  errorMessage?: string;
};

export function CreatePostScreen({
  content,
  onChange,
  onBack,
  onSubmit,
  isSubmitting = false,
  errorMessage,
}: CreatePostScreenProps) {
  const remaining = 280 - content.length;
  const disabled = content.trim().length === 0 || remaining < 0;

  return (
    <SafeAreaView edges={['top', 'bottom']} style={styles.safeArea}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardArea}
      >
        <ScrollView
          contentContainerStyle={styles.page}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.content}>
            <View style={styles.header}>
              <Pressable
                accessibilityLabel="Back to feed"
                accessibilityRole="button"
                onPress={onBack}
                style={({ pressed }) => [styles.backButton, pressed && styles.pressed]}
              >
                <ArrowLeft color={colors.text} size={23} />
              </Pressable>
              <Image source={require('../../assets/logo.png')} style={styles.logo} />
              <View style={styles.headerSpacer} />
            </View>
            <View style={styles.form}>
              <TextInput
                autoFocus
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
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  keyboardArea: {
    flex: 1,
  },
  page: {
    flexGrow: 1,
    alignItems: 'center',
    backgroundColor: colors.surface,
  },
  content: {
    width: '100%',
    maxWidth: layout.contentWidth,
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    minHeight: 64,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomColor: colors.border,
    borderBottomWidth: 1,
    paddingHorizontal: 12,
  },
  backButton: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 22,
  },
  pressed: {
    opacity: 0.6,
  },
  logo: {
    width: 36,
    height: 36,
    resizeMode: 'contain',
  },
  headerSpacer: {
    width: 44,
  },
  form: {
    flex: 1,
    gap: 16,
    padding: 20,
  },
  input: {
    minHeight: 220,
    color: colors.text,
    fontSize: 20,
    lineHeight: 29,
    padding: 0,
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

