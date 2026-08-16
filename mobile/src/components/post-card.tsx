import { useRecyclingState } from '@legendapp/list/react-native';
import { Heart, MessageCircle, Send } from 'lucide-react-native';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import type { Post } from '../models';
import { colors } from '../theme';
import { Avatar } from './avatar';
import { IconButton } from './icon-button';

type PostCardProps = {
  post: Post;
  onToggleLike: (postId: string) => void;
  onComment: (postId: string, content: string) => void;
};

function formatTimestamp(value: string) {
  const elapsedSeconds = Math.max(0, Math.floor((Date.now() - new Date(value).getTime()) / 1000));

  if (elapsedSeconds < 60) {
    return 'now';
  }

  const elapsedMinutes = Math.floor(elapsedSeconds / 60);

  if (elapsedMinutes < 60) {
    return `${elapsedMinutes}m`;
  }

  const elapsedHours = Math.floor(elapsedMinutes / 60);

  if (elapsedHours < 24) {
    return `${elapsedHours}h`;
  }

  return `${Math.floor(elapsedHours / 24)}d`;
}

export function PostCard({ post, onToggleLike, onComment }: PostCardProps) {
  const [isCommenting, setIsCommenting] = useRecyclingState(false);
  const [comment, setComment] = useRecyclingState('');

  const submitComment = () => {
    const content = comment.trim();

    if (!content) {
      return;
    }

    onComment(post.id, content);
    setComment('');
    setIsCommenting(false);
  };

  return (
    <View style={styles.card}>
      <Avatar name={post.author.name} />
      <View style={styles.body}>
        <View style={styles.authorRow}>
          <Text numberOfLines={1} style={styles.name}>
            {post.author.name}
          </Text>
          <Text numberOfLines={1} style={styles.metadata}>
            @{post.author.username} · {formatTimestamp(post.createdAt)}
          </Text>
        </View>
        <Text style={styles.content}>{post.content}</Text>
        <View style={styles.actions}>
          <IconButton
            count={post.comments.length}
            icon={MessageCircle}
            label="Comment"
            onPress={() => setIsCommenting((current) => !current)}
          />
          <IconButton
            active={post.likedByMe}
            activeColor={colors.like}
            count={post.likeCount}
            icon={Heart}
            label={post.likedByMe ? 'Unlike' : 'Like'}
            onPress={() => onToggleLike(post.id)}
          />
        </View>
        {post.comments.length > 0 ? (
          <View style={styles.comments}>
            {post.comments.map((item) => (
              <View key={item.id} style={styles.comment}>
                <Text style={styles.commentText}>
                  <Text style={styles.commentAuthor}>@{item.author.username}</Text> {item.content}
                </Text>
              </View>
            ))}
          </View>
        ) : null}
        {isCommenting ? (
          <View style={styles.commentComposer}>
            <TextInput
              autoFocus
              maxLength={280}
              onChangeText={setComment}
              onSubmitEditing={submitComment}
              placeholder="Add a comment"
              placeholderTextColor={colors.muted}
              selectionColor={colors.primary}
              style={styles.commentInput}
              value={comment}
            />
            <Pressable
              accessibilityLabel="Publish comment"
              accessibilityRole="button"
              disabled={!comment.trim()}
              onPress={submitComment}
              style={({ pressed }) => [
                styles.sendButton,
                pressed && styles.sendButtonPressed,
                !comment.trim() && styles.sendButtonDisabled,
              ]}
            >
              <Send color={colors.white} size={16} />
            </Pressable>
          </View>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    gap: 11,
    marginHorizontal: 12,
    marginTop: 10,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 18,
    backgroundColor: colors.background,
    padding: 14,
    shadowColor: '#0f1419',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 1,
  },
  body: {
    flex: 1,
  },
  authorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  name: {
    maxWidth: '48%',
    color: colors.text,
    fontSize: 16,
    fontWeight: '800',
  },
  metadata: {
    flex: 1,
    color: colors.muted,
    fontSize: 13,
  },
  content: {
    color: colors.text,
    fontSize: 16,
    lineHeight: 23,
    marginTop: 5,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 24,
    marginTop: 8,
  },
  comments: {
    gap: 8,
    marginTop: 6,
    borderRadius: 12,
    backgroundColor: colors.surface,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  comment: {
    flexDirection: 'row',
  },
  commentAuthor: {
    color: colors.text,
    fontWeight: '700',
  },
  commentText: {
    color: colors.text,
    fontSize: 13,
    lineHeight: 18,
  },
  commentComposer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 10,
  },
  commentInput: {
    minHeight: 40,
    flex: 1,
    borderColor: '#dce5e9',
    borderWidth: 1,
    borderRadius: 20,
    backgroundColor: colors.surface,
    color: colors.text,
    fontSize: 14,
    paddingHorizontal: 15,
  },
  sendButton: {
    width: 38,
    height: 38,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 19,
    backgroundColor: colors.primary,
  },
  sendButtonPressed: {
    backgroundColor: colors.primaryPressed,
  },
  sendButtonDisabled: {
    opacity: 0.45,
  },
});
