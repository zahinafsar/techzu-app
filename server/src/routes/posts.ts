import { Router } from 'express';

import { createComment } from '../controllers/create-comment.ts';
import { createPost } from '../controllers/create-post.ts';
import { getPosts } from '../controllers/get-posts.ts';
import { toggleLike } from '../controllers/toggle-like.ts';

export const postsRouter = Router();

postsRouter.get('/', getPosts);
postsRouter.post('/', createPost);
postsRouter.post('/:id/like', toggleLike);
postsRouter.post('/:id/comment', createComment);

