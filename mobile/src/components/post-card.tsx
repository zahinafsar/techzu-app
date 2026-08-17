import { Heart, MessageCircle } from 'lucide-react-native';
import { StyleSheet, Text, View } from 'react-native';

import type { Post } from '../models';
import { colors } from '../theme';
import { formatRelativeTime } from '../utils/format-relative-time';
import { Avatar } from './avatar';
import { IconButton } from './icon-button';

type PostCardProps = {
  post: Post;
  onToggleLike: (postId: string) => void;
  onCommentPress: (postId: string) => void;
};

export function PostCard({ post, onToggleLike, onCommentPress }: PostCardProps) {
  return (
    <View style={styles.card}>
      <Avatar name={post.author.name} />
      <View style={styles.body}>
        <View style={styles.authorRow}>
          <Text numberOfLines={1} style={styles.name}>
            {post.author.name}
          </Text>
          <Text numberOfLines={1} style={styles.metadata}>
            @{post.author.username} · {formatRelativeTime(post.createdAt)}
          </Text>
        </View>
        <Text style={styles.content}>{post.content}</Text>
        <View style={styles.actions}>
          <IconButton
            count={post.comments.length}
            icon={MessageCircle}
            label="Comment"
            onPress={() => onCommentPress(post.id)}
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
});
