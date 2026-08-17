import { LegendList } from '@legendapp/list/react-native';
import { ArrowLeft, Send } from 'lucide-react-native';
import { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  BackHandler,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Avatar } from '../components/avatar';
import { PostCard } from '../components/post-card';
import type { Comment, Post } from '../models';
import { colors, layout } from '../theme';
import { formatRelativeTime } from '../utils/format-relative-time';

type CommentsScreenProps = {
  post: Post;
  onBack: () => void;
  onToggleLike: (postId: string) => void;
  onSubmitComment: (content: string) => Promise<void>;
  isSubmitting?: boolean;
  errorMessage?: string;
};

export function CommentsScreen({
  post,
  onBack,
  onToggleLike,
  onSubmitComment,
  isSubmitting = false,
  errorMessage,
}: CommentsScreenProps) {
  const [content, setContent] = useState('');
  const inputRef = useRef<TextInput>(null);
  const trimmedContent = content.trim();

  useEffect(() => {
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      onBack();
      return true;
    });

    return () => subscription.remove();
  }, [onBack]);

  const focusCommentInput = () => inputRef.current?.focus();

  const submitComment = async () => {
    if (!trimmedContent || isSubmitting) {
      return;
    }

    try {
      await onSubmitComment(trimmedContent);
      setContent('');
    } catch {}
  };

  const renderComment = ({ item }: { item: Comment }) => (
    <View style={styles.commentCard}>
      <Avatar name={item.author.name} size={36} />
      <View style={styles.commentBody}>
        <View style={styles.commentHeader}>
          <Text numberOfLines={1} style={styles.commentName}>
            {item.author.name}
          </Text>
          <Text numberOfLines={1} style={styles.commentMetadata}>
            @{item.author.username} · {formatRelativeTime(item.createdAt)}
          </Text>
        </View>
        <Text style={styles.commentContent}>{item.content}</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView edges={['top', 'bottom']} style={styles.safeArea}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardArea}
      >
        <View style={styles.page}>
          <View style={styles.header}>
            <Pressable
              accessibilityLabel="Back to feed"
              accessibilityRole="button"
              onPress={onBack}
              style={({ pressed }) => [styles.backButton, pressed && styles.pressed]}
            >
              <ArrowLeft color={colors.text} size={23} />
            </Pressable>
            <Text style={styles.title}>Comments</Text>
            <View style={styles.headerSpacer} />
          </View>
          <LegendList
            contentContainerStyle={styles.listContent}
            data={post.comments}
            keyExtractor={(item) => item.id}
            keyboardDismissMode="on-drag"
            keyboardShouldPersistTaps="handled"
            ListEmptyComponent={<Text style={styles.emptyText}>No comments yet.</Text>}
            ListHeaderComponent={
              <View>
                <PostCard
                  onCommentPress={focusCommentInput}
                  onToggleLike={onToggleLike}
                  post={post}
                />
                <Text style={styles.sectionTitle}>Comments</Text>
              </View>
            }
            recycleItems
            renderItem={renderComment}
          />
          {errorMessage ? <Text style={styles.error}>{errorMessage}</Text> : null}
          <View style={styles.composer}>
            <TextInput
              autoFocus
              maxLength={280}
              multiline
              onChangeText={setContent}
              placeholder="Add a comment"
              placeholderTextColor={colors.muted}
              ref={inputRef}
              selectionColor={colors.primary}
              style={styles.input}
              value={content}
            />
            <Pressable
              accessibilityLabel="Publish comment"
              accessibilityRole="button"
              disabled={!trimmedContent || isSubmitting}
              onPress={() => void submitComment()}
              style={({ pressed }) => [
                styles.sendButton,
                pressed && styles.sendButtonPressed,
                (!trimmedContent || isSubmitting) && styles.sendButtonDisabled,
              ]}
            >
              {isSubmitting ? (
                <ActivityIndicator color={colors.white} size="small" />
              ) : (
                <Send color={colors.white} size={17} />
              )}
            </Pressable>
          </View>
        </View>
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
    width: '100%',
    maxWidth: layout.contentWidth,
    flex: 1,
    alignSelf: 'center',
    backgroundColor: colors.surface,
  },
  header: {
    minHeight: 64,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomColor: colors.border,
    borderBottomWidth: 1,
    backgroundColor: colors.background,
    paddingHorizontal: 10,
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
  title: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '800',
  },
  headerSpacer: {
    width: 44,
  },
  listContent: {
    paddingBottom: 10,
  },
  sectionTitle: {
    color: colors.text,
    fontSize: 15,
    fontWeight: '800',
    paddingHorizontal: 16,
    paddingBottom: 8,
    paddingTop: 18,
  },
  commentCard: {
    flexDirection: 'row',
    gap: 10,
    marginHorizontal: 12,
    marginBottom: 8,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 14,
    backgroundColor: colors.background,
    padding: 12,
  },
  commentBody: {
    flex: 1,
  },
  commentHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  commentName: {
    maxWidth: '45%',
    color: colors.text,
    fontSize: 14,
    fontWeight: '800',
  },
  commentMetadata: {
    flex: 1,
    color: colors.muted,
    fontSize: 12,
  },
  commentContent: {
    color: colors.text,
    fontSize: 14,
    lineHeight: 20,
    marginTop: 3,
  },
  emptyText: {
    color: colors.muted,
    fontSize: 14,
    paddingHorizontal: 16,
    paddingVertical: 18,
  },
  error: {
    borderTopColor: colors.border,
    borderTopWidth: 1,
    backgroundColor: '#fff4f4',
    color: colors.danger,
    fontSize: 13,
    paddingHorizontal: 16,
    paddingVertical: 9,
  },
  composer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 9,
    borderTopColor: colors.border,
    borderTopWidth: 1,
    backgroundColor: colors.background,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  input: {
    minHeight: 42,
    maxHeight: 100,
    flex: 1,
    borderColor: '#dce5e9',
    borderWidth: 1,
    borderRadius: 21,
    backgroundColor: colors.surface,
    color: colors.text,
    fontSize: 14,
    lineHeight: 19,
    paddingHorizontal: 15,
    paddingVertical: 10,
    textAlignVertical: 'top',
  },
  sendButton: {
    width: 42,
    height: 42,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 21,
    backgroundColor: colors.primary,
  },
  sendButtonPressed: {
    backgroundColor: colors.primaryPressed,
  },
  sendButtonDisabled: {
    opacity: 0.45,
  },
});
