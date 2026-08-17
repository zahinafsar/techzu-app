import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';

import { ApiError } from '../api/api-error';
import { useCreatePost } from '../api/use-create-post';
import { useGetPosts } from '../api/use-get-posts';
import { useLogin } from '../api/use-login';
import { useSignup } from '../api/use-signup';
import { useToggleLike } from '../api/use-toggle-like';
import { CreatePostModal } from '../components/create-post-modal';
import { FeedScreen } from '../screens/feed-screen';
import { LoginScreen } from '../screens/login-screen';
import { SignupScreen } from '../screens/signup-screen';
import { useAuth } from '../state/auth-context';
import { colors } from '../theme';

function getErrorMessage(error: unknown) {
  if (error instanceof ApiError || error instanceof Error) {
    return error.message;
  }

  return undefined;
}

export default function HomeRoute() {
  const router = useRouter();
  const { session, isRestoring } = useAuth();
  const [authScreen, setAuthScreen] = useState<'login' | 'signup'>('login');
  const [isCreatePostOpen, setIsCreatePostOpen] = useState(false);
  const [postContent, setPostContent] = useState('');
  const login = useLogin();
  const signup = useSignup();
  const posts = useGetPosts('', Boolean(session));
  const createPost = useCreatePost();
  const toggleLike = useToggleLike();
  const feedPosts = posts.data?.pages.flatMap((page) => page.items) ?? [];
  const feedError = getErrorMessage(posts.error) ?? getErrorMessage(toggleLike.error);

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
        onOpenComments={(postId) =>
          router.push({ pathname: '/comments/[postId]', params: { postId } })
        }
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

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
  },
});
