import { Router } from 'express';
import {
  getPosts,
  createPost,
  deletePost,
  toggleLike,
  toggleSave,
  getComments,
  addComment
} from '../controllers/postController.js';
import { authenticate, optionalAuth } from '../middleware/auth.js';

const router = Router();

router.get('/', optionalAuth, getPosts);
router.post('/', authenticate, createPost);
router.delete('/:id', authenticate, deletePost);
router.post('/:id/like', authenticate, toggleLike);
router.post('/:id/save', authenticate, toggleSave);
router.get('/:id/comments', getComments);
router.post('/:id/comments', authenticate, addComment);

export default router;
