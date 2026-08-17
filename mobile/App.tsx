import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { ActivityIndicator, StyleSheet, View } from 'react-native';

import { ApiError } from './src/api/api-error';
import { useCreateComment } from './src/api/use-create-comment';
import { useCreatePost } from './src/api/use-create-post';
import { useGetPosts } from './src/api/use-get-posts';
import { useLogin } from './src/api/use-login';
import { useSignup } from './src/api/use-signup';
import { useToggleLike } from './src/api/use-toggle-like';
import { CreatePostModal } from './src/components/create-post-modal';
import { useNotifications } from './src/notifications/use-notifications';
import { CommentsScreen } from './src/screens/comments-screen';
import { FeedScreen } from './src/screens/feed-screen';
import { LoginScreen } from './src/screens/login-screen';
import { SignupScreen } from './src/screens/signup-screen';
import { AppProviders } from './src/state/app-providers';
import { useAuth } from './src/state/auth-context';
import { colors } from './src/theme';

function getErrorMessage(error: unknown) {
  if (error instanceof ApiError || error instanceof Error) {
    return error.message;
  }

  return undefined;
}

function AppContent() {
  const { session, isRestoring } = useAuth();
  const [authScreen, setAuthScreen] = useState<'login' | 'signup'>('login');
  const [isCreatePostOpen, setIsCreatePostOpen] = useState(false);
  const [selectedPostId, setSelectedPostId] = useState<string | null>(null);
  const [postContent, setPostContent] = useState('');
  const login = useLogin();
  const signup = useSignup();
  const posts = useGetPosts('', Boolean(session));
  const createPost = useCreatePost();
  const toggleLike = useToggleLike();
  const createComment = useCreateComment();
  useNotifications(session?.user.id);
  const feedPosts = posts.data?.pages.flatMap((page) => page.items) ?? [];
  const selectedPost = feedPosts.find((post) => post.id === selectedPostId);
  const feedError =
    getErrorMessage(posts.error) ?? getErrorMessage(toggleLike.error);

  if (isRestoring) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator color={colors.primary} size="large" />
      </View>
    );
  }

  if (!session) {
    if (authScreen === 'signup') {
      return (
        <SignupScreen
          errorMessage={getErrorMessage(signup.error)}
          isSubmitting={signup.isPending}
          onShowLogin={() => {
            signup.reset();
            setAuthScreen('login');
          }}
          onSignup={(name, username, email, password) =>
            signup.mutate({ name, username, email, password })
          }
        />
      );
    }

    return (
      <LoginScreen
        errorMessage={getErrorMessage(login.error)}
        isSubmitting={login.isPending}
        onLogin={(email, password) => login.mutate({ email, password })}
        onShowSignup={() => {
          login.reset();
          setAuthScreen('signup');
        }}
      />
    );
  }

  if (selectedPost) {
    return (
      <CommentsScreen
        errorMessage={
          getErrorMessage(createComment.error) ?? getErrorMessage(toggleLike.error)
        }
        isSubmitting={createComment.isPending}
        onBack={() => {
          createComment.reset();
          setSelectedPostId(null);
        }}
        onSubmitComment={async (content) => {
          await createComment.mutateAsync({ postId: selectedPost.id, content });
        }}
        onToggleLike={(postId) => toggleLike.mutate(postId)}
        post={selectedPost}
      />
    );
  }

  return (
    <>
      <FeedScreen
        errorMessage={feedError}
        hasMore={posts.hasNextPage}
        isLoading={posts.isLoading}
        isLoadingMore={posts.isFetchingNextPage}
        isRefreshing={posts.isRefetching && !posts.isFetchingNextPage}
        onCreatePost={() => {
          createPost.reset();
          setIsCreatePostOpen(true);
        }}
        onLoadMore={() => {
          if (posts.hasNextPage && !posts.isFetchingNextPage) {
            void posts.fetchNextPage();
          }
        }}
        onOpenComments={(postId) => {
          createComment.reset();
          toggleLike.reset();
          setSelectedPostId(postId);
        }}
        onRefresh={() => void posts.refetch()}
        onToggleLike={(postId) => toggleLike.mutate(postId)}
        posts={feedPosts}
      />
      <CreatePostModal
        content={postContent}
        errorMessage={getErrorMessage(createPost.error)}
        isSubmitting={createPost.isPending}
        onChange={setPostContent}
        onClose={() => {
          createPost.reset();
          setPostContent('');
          setIsCreatePostOpen(false);
        }}
        onSubmit={() => {
          const content = postContent.trim();

          if (!content || content.length > 280) {
            return;
          }

          createPost.mutate(content, {
            onSuccess: () => {
              setPostContent('');
              setIsCreatePostOpen(false);
            },
          });
        }}
        visible={isCreatePostOpen}
      />
    </>
  );
}

export default function App() {
  return (
    <AppProviders>
      <StatusBar backgroundColor={colors.background} style="dark" />
      <AppContent />
    </AppProviders>
  );
}

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
  },
});
