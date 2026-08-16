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
                <Text style={styles.commentAuthor}>@{item.author.username}</Text>
                <Text style={styles.commentText}>{item.content}</Text>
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
    gap: 12,
    padding: 16,
    borderBottomColor: colors.border,
    borderBottomWidth: 1,
    backgroundColor: colors.background,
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
    maxWidth: '45%',
    color: colors.text,
    fontSize: 15,
    fontWeight: '700',
  },
  metadata: {
    flex: 1,
    color: colors.muted,
    fontSize: 14,
  },
  content: {
    color: colors.text,
    fontSize: 16,
    lineHeight: 22,
    marginTop: 4,
  },
  actions: {
    maxWidth: 220,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 6,
  },
  comments: {
    gap: 9,
    borderTopColor: colors.border,
    borderTopWidth: 1,
    paddingTop: 12,
  },
  comment: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 5,
  },
  commentAuthor: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '700',
  },
  commentText: {
    color: colors.text,
    fontSize: 14,
    lineHeight: 19,
  },
  commentComposer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 12,
  },
  commentInput: {
    minHeight: 42,
    flex: 1,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 21,
    color: colors.text,
    fontSize: 14,
    paddingHorizontal: 15,
  },
  sendButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20,
    backgroundColor: colors.primary,
  },
  sendButtonPressed: {
    backgroundColor: colors.primaryPressed,
  },
  sendButtonDisabled: {
    opacity: 0.45,
  },
});
