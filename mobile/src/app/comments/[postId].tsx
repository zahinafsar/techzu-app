import { Redirect, useLocalSearchParams, useRouter } from 'expo-router';
import { ActivityIndicator, StyleSheet, View } from 'react-native';

import { ApiError } from '../../api/api-error';
import { useCreateComment } from '../../api/use-create-comment';
import { useGetPosts } from '../../api/use-get-posts';
import { useToggleLike } from '../../api/use-toggle-like';
import { CommentsScreen } from '../../screens/comments-screen';
import { useAuth } from '../../state/auth-context';
import { colors } from '../../theme';

function getErrorMessage(error: unknown) {
  if (error instanceof ApiError || error instanceof Error) {
    return error.message;
  }

  return undefined;
}

export default function CommentsRoute() {
  const router = useRouter();
  const params = useLocalSearchParams<{ postId: string }>();
  const { session, isRestoring } = useAuth();
  const posts = useGetPosts('', Boolean(session));
  const createComment = useCreateComment();
  const toggleLike = useToggleLike();
  const postId = Array.isArray(params.postId) ? params.postId[0] : params.postId;
  const feedPosts = posts.data?.pages.flatMap((page) => page.items) ?? [];
  const post = feedPosts.find((item) => item.id === postId);

  if (isRestoring || (session && posts.isLoading)) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator color={colors.primary} size="large" />
      </View>
    );
  }

  if (!session || !post) {
    return <Redirect href="/" />;
  }

  const goBack = () => {
    if (router.canGoBack()) {
      router.back();
      return;
    }

    router.replace('/');
  };

  return (
    <CommentsScreen
      errorMessage={
        getErrorMessage(posts.error) ??
        getErrorMessage(createComment.error) ??
        getErrorMessage(toggleLike.error)
      }
      isSubmitting={createComment.isPending}
      onBack={goBack}
      onSubmitComment={async (content) => {
        await createComment.mutateAsync({ postId: post.id, content });
      }}
      onToggleLike={(targetPostId) => toggleLike.mutate(targetPostId)}
      post={post}
    />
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
