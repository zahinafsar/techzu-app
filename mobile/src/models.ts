export type UserSummary = {
  id: string;
  name: string;
  username: string;
};

export type Comment = {
  id: string;
  content: string;
  createdAt: string;
  author: UserSummary;
};

export type Post = {
  id: string;
  content: string;
  createdAt: string;
  author: UserSummary;
  likedByMe: boolean;
  likeCount: number;
  comments: Comment[];
};

