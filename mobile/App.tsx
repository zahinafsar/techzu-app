import { useMemo, useState } from 'react';
import { StatusBar } from 'expo-status-bar';

import type { Post, UserSummary } from './src/models';
import { FeedScreen } from './src/screens/feed-screen';
import { LoginScreen } from './src/screens/login-screen';
import { SignupScreen } from './src/screens/signup-screen';

const currentUser: UserSummary = {
  id: 'user-1',
  name: 'Zahin Afsar',
  username: 'zahinafsar',
};

const initialPosts: Post[] = [
  {
    id: 'post-1',
    content: 'Building a lightweight social feed with a focus on clarity and useful interactions.',
    createdAt: new Date(Date.now() - 1000 * 60 * 18).toISOString(),
    author: {
      id: 'user-2',
      name: 'Nadia Rahman',
      username: 'nadiarahman',
    },
    likedByMe: false,
    likeCount: 12,
    comments: [],
  },
  {
    id: 'post-2',
    content: 'Simple products are often the result of careful decisions, not fewer decisions.',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 3).toISOString(),
    author: {
      id: 'user-3',
      name: 'Rafi Ahmed',
      username: 'rafiahmed',
    },
    likedByMe: true,
    likeCount: 28,
    comments: [
      {
        id: 'comment-1',
        content: 'That distinction matters a lot.',
        createdAt: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
        author: currentUser,
      },
    ],
  },
];

export default function App() {
  const [screen, setScreen] = useState<'login' | 'signup' | 'feed'>('login');
  const [posts, setPosts] = useState(initialPosts);
  const [postContent, setPostContent] = useState('');
  const [usernameFilter, setUsernameFilter] = useState('');

  const filteredPosts = useMemo(() => {
    const filter = usernameFilter.trim().toLowerCase();

    if (!filter) {
      return posts;
    }

    return posts.filter((post) => post.author.username.toLowerCase().includes(filter));
  }, [posts, usernameFilter]);

  const createPost = () => {
    const content = postContent.trim();

    if (!content || content.length > 280) {
      return;
    }

    setPosts((current) => [
      {
        id: `post-${Date.now()}`,
        content,
        createdAt: new Date().toISOString(),
        author: currentUser,
        likedByMe: false,
        likeCount: 0,
        comments: [],
      },
      ...current,
    ]);
    setPostContent('');
  };

  const toggleLike = (postId: string) => {
    setPosts((current) =>
      current.map((post) =>
        post.id === postId
          ? {
              ...post,
              likedByMe: !post.likedByMe,
              likeCount: post.likeCount + (post.likedByMe ? -1 : 1),
            }
          : post,
      ),
    );
  };

  const createComment = (postId: string, content: string) => {
    setPosts((current) =>
      current.map((post) =>
        post.id === postId
          ? {
              ...post,
              comments: [
                ...post.comments,
                {
                  id: `comment-${Date.now()}`,
                  content,
                  createdAt: new Date().toISOString(),
                  author: currentUser,
                },
              ],
            }
          : post,
      ),
    );
  };

  return (
    <>
      <StatusBar style="dark" />
      {screen === 'login' ? (
        <LoginScreen onLogin={() => setScreen('feed')} onShowSignup={() => setScreen('signup')} />
      ) : null}
      {screen === 'signup' ? (
        <SignupScreen onShowLogin={() => setScreen('login')} onSignup={() => setScreen('feed')} />
      ) : null}
      {screen === 'feed' ? (
        <FeedScreen
          currentUser={currentUser}
          onComment={createComment}
          onCreatePost={createPost}
          onLogout={() => setScreen('login')}
          onPostContentChange={setPostContent}
          onToggleLike={toggleLike}
          onUsernameFilterChange={setUsernameFilter}
          postContent={postContent}
          posts={filteredPosts}
          usernameFilter={usernameFilter}
        />
      ) : null}
    </>
  );
}
