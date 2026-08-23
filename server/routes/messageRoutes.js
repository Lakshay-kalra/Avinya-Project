import { Router } from 'express';
import { getConversations, getMessages, sendMessage } from '../controllers/messageController.js';
import { authenticate } from '../middleware/auth.js';

const router = Router();

router.use(authenticate);

router.get('/conversations', getConversations);
router.get('/:contactId', getMessages);
router.post('/', sendMessage);

export default router;
