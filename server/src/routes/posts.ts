import { Router } from 'express';

import { createComment } from '../controllers/create-comment.ts';
import { createPost } from '../controllers/create-post.ts';
import { getPosts } from '../controllers/get-posts.ts';
import { setLike } from '../controllers/set-like.ts';

export const postsRouter = Router();

postsRouter.get('/', getPosts);
postsRouter.post('/', createPost);
postsRouter.put('/:id/like', setLike);
postsRouter.post('/:id/comment', createComment);
