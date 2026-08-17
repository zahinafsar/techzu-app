import {
  LegendList,
  type OnViewableItemsChangedInfo,
} from '@legendapp/list/react-native';
import { Plus } from 'lucide-react-native';
import { useCallback, useEffect, useRef } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Brand } from '../components/brand';
import { PostCard } from '../components/post-card';
import type { Post } from '../models';
import { colors, layout } from '../theme';

type FeedScreenProps = {
  posts: Post[];
  onCreatePost: () => void;
  onToggleLike: (postId: string) => void;
  onOpenComments: (postId: string) => void;
  onRefresh: () => void;
  onLoadMore: () => void;
  isLoading?: boolean;
  isRefreshing?: boolean;
  isLoadingMore?: boolean;
  hasMore?: boolean;
  errorMessage?: string;
};

export function FeedScreen({
  posts,
  onCreatePost,
  onToggleLike,
  onOpenComments,
  onRefresh,
  onLoadMore,
  isLoading = false,
  isRefreshing = false,
  isLoadingMore = false,
  hasMore = false,
  errorMessage,
}: FeedScreenProps) {
  const paginationRef = useRef({ hasMore, isLoadingMore, onLoadMore, postCount: posts.length });
  const requestedPostCountRef = useRef<number | null>(null);

  paginationRef.current = { hasMore, isLoadingMore, onLoadMore, postCount: posts.length };

  useEffect(() => {
    if (!isLoadingMore && requestedPostCountRef.current === posts.length) {
      requestedPostCountRef.current = null;
    }
  }, [isLoadingMore, posts.length]);

  const handleViewableItemsChanged = useCallback(
    ({ viewableItems }: OnViewableItemsChangedInfo<Post>) => {
      const pagination = paginationRef.current;
      const isLastPostVisible = viewableItems.some(
        (item) => item.index === pagination.postCount - 1,
      );

      if (
        !isLastPostVisible ||
        !pagination.hasMore ||
        pagination.isLoadingMore ||
        requestedPostCountRef.current === pagination.postCount
      ) {
        return;
      }

      requestedPostCountRef.current = pagination.postCount;
      pagination.onLoadMore();
    },
    [],
  );

  return (
    <SafeAreaView edges={['top', 'bottom']} style={styles.safeArea}>
      <View style={styles.page}>
        <View style={styles.content}>
          <View style={styles.header}>
            <Brand />
            <Pressable
              accessibilityLabel="Create post"
              accessibilityRole="button"
              onPress={onCreatePost}
              style={({ pressed }) => [styles.createButton, pressed && styles.pressed]}
            >
              <Plus color={colors.white} size={22} strokeWidth={2.5} />
            </Pressable>
          </View>
          <LegendList
            contentContainerStyle={styles.listContent}
            ListEmptyComponent={
              <View style={styles.emptyState}>
                {isLoading ? (
                  <ActivityIndicator color={colors.primary} size="large" />
                ) : (
                  <Text style={styles.emptyText}>No posts yet.</Text>
                )}
              </View>
            }
            ListFooterComponent={
              isLoadingMore ? (
                <ActivityIndicator color={colors.primary} style={styles.footerLoader} />
              ) : null
            }
            ListHeaderComponent={
              errorMessage ? (
                <View style={styles.errorBanner}>
                  <Text style={styles.errorText}>{errorMessage}</Text>
                </View>
              ) : null
            }
            data={posts}
            keyExtractor={(item) => item.id}
            keyboardShouldPersistTaps="handled"
            onRefresh={onRefresh}
            onViewableItemsChanged={handleViewableItemsChanged}
            recycleItems
            refreshing={isRefreshing}
            renderItem={({ item }) => (
              <PostCard
                onCommentPress={onOpenComments}
                onToggleLike={onToggleLike}
                post={item}
              />
            )}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  page: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: colors.surface,
  },
  content: {
    width: '100%',
    maxWidth: layout.contentWidth,
    flex: 1,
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
    paddingHorizontal: 16,
  },
  listContent: {
    paddingBottom: 12,
  },
  createButton: {
    width: 42,
    height: 42,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 21,
    backgroundColor: colors.primary,
  },
  pressed: {
    opacity: 0.72,
  },
  emptyState: {
    alignItems: 'center',
    padding: 56,
  },
  emptyText: {
    color: colors.muted,
    fontSize: 15,
  },
  footerLoader: {
    paddingVertical: 24,
  },
  errorBanner: {
    borderBottomColor: colors.border,
    borderBottomWidth: 1,
    backgroundColor: '#fff4f4',
    paddingHorizontal: 16,
    paddingVertical: 11,
  },
  errorText: {
    color: colors.danger,
    fontSize: 14,
    lineHeight: 19,
  },
});
