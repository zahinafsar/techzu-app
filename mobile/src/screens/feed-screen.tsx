import { Bell, LogOut, Search } from 'lucide-react-native';
import {
  ActivityIndicator,
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Composer } from '../components/composer';
import { PostCard } from '../components/post-card';
import type { Post, UserSummary } from '../models';
import { colors, layout } from '../theme';

type FeedScreenProps = {
  currentUser: UserSummary;
  posts: Post[];
  postContent: string;
  usernameFilter: string;
  onPostContentChange: (value: string) => void;
  onUsernameFilterChange: (value: string) => void;
  onCreatePost: () => void;
  onToggleLike: (postId: string) => void;
  onComment: (postId: string, content: string) => void;
  onLogout: () => void;
  onRefresh: () => void;
  onLoadMore: () => void;
  isLoading?: boolean;
  isRefreshing?: boolean;
  isLoadingMore?: boolean;
  isCreatingPost?: boolean;
  hasMore?: boolean;
  errorMessage?: string;
};

export function FeedScreen({
  currentUser,
  posts,
  postContent,
  usernameFilter,
  onPostContentChange,
  onUsernameFilterChange,
  onCreatePost,
  onToggleLike,
  onComment,
  onLogout,
  onRefresh,
  onLoadMore,
  isLoading = false,
  isRefreshing = false,
  isLoadingMore = false,
  isCreatingPost = false,
  hasMore = false,
  errorMessage,
}: FeedScreenProps) {
  return (
    <SafeAreaView edges={['top', 'bottom']} style={styles.safeArea}>
      <View style={styles.page}>
        <View style={styles.timeline}>
          <View style={styles.header}>
            <View style={styles.brandGroup}>
              <Image source={require('../../assets/logo.png')} style={styles.logo} />
              <View>
                <Text style={styles.brand}>Techzu</Text>
                <Text style={styles.heading}>Home</Text>
              </View>
            </View>
            <View style={styles.headerActions}>
              <Pressable accessibilityLabel="Notifications" style={styles.headerButton}>
                <Bell color={colors.text} size={21} />
              </Pressable>
              <Pressable accessibilityLabel="Sign out" onPress={onLogout} style={styles.headerButton}>
                <LogOut color={colors.text} size={21} />
              </Pressable>
            </View>
          </View>
          <FlatList
            ListEmptyComponent={
              <View style={styles.emptyState}>
                {isLoading ? (
                  <ActivityIndicator color={colors.primary} size="large" />
                ) : (
                  <>
                    <Text style={styles.emptyTitle}>No posts found</Text>
                    <Text style={styles.emptyText}>
                      Try another username or publish the first post.
                    </Text>
                  </>
                )}
              </View>
            }
            ListFooterComponent={
              isLoadingMore ? (
                <ActivityIndicator color={colors.primary} style={styles.footerLoader} />
              ) : null
            }
            ListHeaderComponent={
              <View>
                <Composer
                  name={currentUser.name}
                  isSubmitting={isCreatingPost}
                  onChange={onPostContentChange}
                  onSubmit={onCreatePost}
                  value={postContent}
                />
                <View style={styles.filter}>
                  <Search color={colors.muted} size={18} />
                  <TextInput
                    autoCapitalize="none"
                    onChangeText={onUsernameFilterChange}
                    placeholder="Filter feed by username"
                    placeholderTextColor={colors.muted}
                    selectionColor={colors.primary}
                    style={styles.filterInput}
                    value={usernameFilter}
                  />
                </View>
                {errorMessage ? (
                  <View style={styles.errorBanner}>
                    <Text style={styles.errorText}>{errorMessage}</Text>
                  </View>
                ) : null}
              </View>
            }
            data={posts}
            keyExtractor={(item) => item.id}
            keyboardShouldPersistTaps="handled"
            onEndReached={hasMore ? onLoadMore : undefined}
            onEndReachedThreshold={0.35}
            onRefresh={onRefresh}
            refreshing={isRefreshing}
            renderItem={({ item }) => (
              <PostCard onComment={onComment} onToggleLike={onToggleLike} post={item} />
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
  timeline: {
    width: '100%',
    maxWidth: layout.contentWidth,
    flex: 1,
    borderColor: colors.border,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    backgroundColor: colors.background,
  },
  header: {
    minHeight: 66,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomColor: colors.border,
    borderBottomWidth: 1,
    paddingHorizontal: 16,
  },
  brand: {
    color: colors.primary,
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  brandGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  logo: {
    width: 40,
    height: 40,
    resizeMode: 'contain',
  },
  heading: {
    color: colors.text,
    fontSize: 20,
    fontWeight: '800',
  },
  headerActions: {
    flexDirection: 'row',
    gap: 4,
  },
  headerButton: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 22,
  },
  filter: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderBottomColor: colors.border,
    borderBottomWidth: 1,
    backgroundColor: colors.surface,
    paddingHorizontal: 16,
  },
  filterInput: {
    flex: 1,
    color: colors.text,
    fontSize: 15,
    paddingVertical: 0,
  },
  emptyState: {
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 32,
    paddingVertical: 64,
  },
  emptyTitle: {
    color: colors.text,
    fontSize: 21,
    fontWeight: '800',
  },
  emptyText: {
    maxWidth: 320,
    color: colors.muted,
    fontSize: 15,
    lineHeight: 21,
    textAlign: 'center',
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
