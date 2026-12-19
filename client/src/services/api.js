const API_BASE = '/api';

export function getAuthToken() {
  return localStorage.getItem('uconnect_token');
}

export function setAuthToken(token) {
  if (token) {
    localStorage.setItem('uconnect_token', token);
  } else {
    localStorage.removeItem('uconnect_token');
  }
}

async function request(endpoint, options = {}, retries = 1) {
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {})
  };

  const token = getAuthToken();
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  try {
    const response = await fetch(`${API_BASE}${endpoint}`, {
      ...options,
      headers
    });

    let data;
    try {
      data = await response.json();
    } catch {
      data = { success: false, message: response.statusText || 'Server communication error' };
    }

    // If transient proxy / server restart 503 error occurred, retry once after 200ms
    if (response.status === 503 && retries > 0) {
      await new Promise(r => setTimeout(r, 200));
      return request(endpoint, options, retries - 1);
    }

    if (!response.ok) {
      throw new Error(data.message || 'Something went wrong');
    }

    return data;
  } catch (err) {
    if (retries > 0 && (err.name === 'TypeError' || err.message.includes('fetch'))) {
      await new Promise(r => setTimeout(r, 200));
      return request(endpoint, options, retries - 1);
    }
    throw err;
  }
}

function buildQuery(params = {}) {
  const clean = {};
  for (const [k, v] of Object.entries(params)) {
    if (v !== undefined && v !== null && v !== '' && v !== 'all') {
      clean[k] = v;
    }
  }
  const q = new URLSearchParams(clean).toString();
  return q ? `?${q}` : '';
}

export const api = {
  // Auth
  register: (userData) => request('/auth/register', { method: 'POST', body: JSON.stringify(userData) }),
  login: (credentials) => request('/auth/login', { method: 'POST', body: JSON.stringify(credentials) }),
  sendOTP: (payload) => request('/auth/send-otp', { method: 'POST', body: JSON.stringify(payload) }),
  verifyOTP: (payload) => request('/auth/verify-otp', { method: 'POST', body: JSON.stringify(payload) }),
  forgotPassword: (payload) => request('/auth/forgot-password', { method: 'POST', body: JSON.stringify(payload) }),
  resetPassword: (payload) => request('/auth/reset-password', { method: 'POST', body: JSON.stringify(payload) }),
  logout: () => request('/auth/logout', { method: 'POST' }),
  getMe: () => request('/auth/me'),

  // Users & Profiles
  getUsers: (params = {}) => request(`/users${buildQuery(params)}`),
  getUserById: (id) => request(`/users/${id}`),
  updateProfile: (profileData) => request('/users/profile', { method: 'PUT', body: JSON.stringify(profileData) }),
  blockUser: (id) => request(`/users/${id}/block`, { method: 'POST' }),
  unblockUser: (id) => request(`/users/${id}/block`, { method: 'DELETE' }),
  getBlockedUsers: () => request('/users/blocked/list'),
  getFavouriteLocations: () => request('/users/favourites/locations'),
  toggleFavouriteLocation: (building_id) => request('/users/favourites/locations', { method: 'POST', body: JSON.stringify({ building_id }) }),

  // Posts
  getPosts: (params = {}) => request(`/posts${buildQuery(params)}`),
  createPost: (postData) => request('/posts', { method: 'POST', body: JSON.stringify(postData) }),
  deletePost: (id) => request(`/posts/${id}`, { method: 'DELETE' }),
  toggleLike: (id) => request(`/posts/${id}/like`, { method: 'POST' }),
  toggleSave: (id) => request(`/posts/${id}/save`, { method: 'POST' }),
  getComments: (id) => request(`/posts/${id}/comments`),
  addComment: (id, content) => request(`/posts/${id}/comments`, { method: 'POST', body: JSON.stringify({ content }) }),

  // Clubs
  getClubs: (params = {}) => request(`/clubs${buildQuery(params)}`),
  getFeaturedClubs: () => request('/clubs/featured'),
  getClubById: (id) => request(`/clubs/${id}`),
  getClubEvents: (id) => request(`/clubs/${id}/events`),
  toggleClubJoin: (id) => request(`/clubs/${id}/join`, { method: 'POST' }),

  // Events
  getEvents: (params = {}) => request(`/events${buildQuery(params)}`),
  getPastEvents: (params = {}) => request(`/events/past${buildQuery(params)}`),
  getEventById: (id) => request(`/events/${id}`),
  toggleRsvp: (id, status = 'attending') => request(`/events/${id}/rsvp`, { method: 'POST', body: JSON.stringify({ status }) }),

  // News
  getNews: (params = {}) => request(`/news${buildQuery(params)}`),
  getNewsById: (id) => request(`/news/${id}`),

  // Friends & Connections
  getFriends: () => request('/friends'),
  sendFriendRequest: (targetUserId) => request('/friends/request', { method: 'POST', body: JSON.stringify({ targetUserId }) }),
  respondFriendRequest: (senderId, action) => request('/friends/respond', { method: 'POST', body: JSON.stringify({ senderId, action }) }),
  removeFriend: (targetUserId) => request(`/friends/${targetUserId}`, { method: 'DELETE' }),

  // Messages
  getConversations: () => request('/messages/conversations'),
  getMessages: (contactId) => request(`/messages/${contactId}`),
  sendMessage: (receiverId, content) => request('/messages', { method: 'POST', body: JSON.stringify({ receiverId, content }) }),

  // Notifications
  getNotifications: () => request('/notifications'),
  markNotificationsRead: () => request('/notifications/mark-read', { method: 'POST' }),

  // Search
  searchAll: (q) => request(`/search?q=${encodeURIComponent(q)}`),

  // Notifications Preferences
  getNotificationPreferences: () => request('/notifications/preferences'),
  updateNotificationPreferences: (prefs) => request('/notifications/preferences', { method: 'PUT', body: JSON.stringify(prefs) }),

  // Clubs & Events Extensions
  getClubCommunity: (id) => request(`/clubs/${id}/community`),
  postClubAnnouncement: (id, data) => request(`/clubs/${id}/announcements`, { method: 'POST', body: JSON.stringify(data) }),
  postClubDiscussion: (id, content) => request(`/clubs/${id}/discussions`, { method: 'POST', body: JSON.stringify({ content }) }),
  toggleEventReminder: (id) => request(`/events/${id}/reminder`, { method: 'POST' }),

  // UConnect Knowledge Ecosystem
  getSubjects: (params = {}) => request(`/knowledge/subjects${buildQuery(params)}`),
  getSubjectById: (id) => request(`/knowledge/subjects/${id}`),
  toggleFollowSubject: (id) => request(`/knowledge/subjects/${id}/follow`, { method: 'POST' }),

  getResources: (params = {}) => request(`/knowledge/resources${buildQuery(params)}`),
  createResource: (data) => request('/knowledge/resources', { method: 'POST', body: JSON.stringify(data) }),
  getResourceReviews: (id) => request(`/knowledge/resources/${id}/reviews`),
  reviewResource: (id, data) => request(`/knowledge/resources/${id}/review`, { method: 'POST', body: JSON.stringify(data) }),
  toggleResourceBookmark: (id) => request(`/knowledge/resources/${id}/bookmark`, { method: 'POST' }),

  getSeniors: (params = {}) => request(`/knowledge/seniors${buildQuery(params)}`),
  createGuidanceRequest: (data) => request('/knowledge/guidance-requests', { method: 'POST', body: JSON.stringify(data) }),

  getDiscussions: (params = {}) => request(`/knowledge/discussions${buildQuery(params)}`),
  createDiscussion: (data) => request('/knowledge/discussions', { method: 'POST', body: JSON.stringify(data) }),
  toggleDiscussionUpvote: (id) => request(`/knowledge/discussions/${id}/upvote`, { method: 'POST' }),
  toggleDiscussionBookmark: (id) => request(`/knowledge/discussions/${id}/bookmark`, { method: 'POST' }),
  getDiscussionComments: (id) => request(`/knowledge/discussions/${id}/comments`),
  addDiscussionComment: (id, data) => request(`/knowledge/discussions/${id}/comments`, { method: 'POST', body: JSON.stringify(data) }),

  discoverAcademic: (params = {}) => request(`/knowledge/discover${buildQuery(params)}`),
  getSavedItems: () => request('/knowledge/saved'),
  reportContent: (data) => request('/knowledge/reports', { method: 'POST', body: JSON.stringify(data) }),
};
