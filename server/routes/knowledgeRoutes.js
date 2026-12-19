import { Router } from 'express';
import {
  getSubjects,
  getSubjectById,
  toggleFollowSubject,
  getResources,
  createResource,
  reviewResource,
  getResourceReviews,
  toggleResourceBookmark,
  getSeniors,
  createGuidanceRequest,
  getDiscussions,
  createDiscussion,
  toggleDiscussionUpvote,
  toggleDiscussionBookmark,
  getDiscussionComments,
  addDiscussionComment,
  discoverAcademic,
  getSavedItems,
  createContentReport,
} from '../controllers/knowledgeController.js';
import { authenticate, optionalAuth } from '../middleware/auth.js';

const router = Router();

// Subject Library
router.get('/subjects', optionalAuth, getSubjects);
router.get('/subjects/:id', optionalAuth, getSubjectById);
router.post('/subjects/:id/follow', authenticate, toggleFollowSubject);

// Resource Hub
router.get('/resources', optionalAuth, getResources);
router.post('/resources', authenticate, createResource);
router.get('/resources/:id/reviews', getResourceReviews);
router.post('/resources/:id/review', authenticate, reviewResource);
router.post('/resources/:id/bookmark', authenticate, toggleResourceBookmark);

// Senior Guidance
router.get('/seniors', optionalAuth, getSeniors);
router.post('/guidance-requests', authenticate, createGuidanceRequest);

// Academic Community
router.get('/discussions', optionalAuth, getDiscussions);
router.post('/discussions', authenticate, createDiscussion);
router.post('/discussions/:id/upvote', authenticate, toggleDiscussionUpvote);
router.post('/discussions/:id/bookmark', authenticate, toggleDiscussionBookmark);
router.get('/discussions/:id/comments', getDiscussionComments);
router.post('/discussions/:id/comments', authenticate, addDiscussionComment);

// Academic Discovery, Saved & Reports
router.get('/discover', optionalAuth, discoverAcademic);
router.get('/saved', authenticate, getSavedItems);
router.post('/reports', authenticate, createContentReport);

export default router;
