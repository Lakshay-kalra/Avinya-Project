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

  // Food
  getFoodVenues: (params = {}) => request(`/food${buildQuery(params)}`),

  // Reels
  getReels: () => request('/reels'),
  likeReel: (id) => request(`/reels/${id}/like`, { method: 'POST' }),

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

  // Commute & Campus Mobility
  getCommuteOverview: () => request('/commute/overview'),
  getCommuteRides: () => request('/commute/rides'),
  createCommuteRide: (data) => request('/commute/rides', { method: 'POST', body: JSON.stringify(data) }),
  requestCommuteRide: (slug) => request(`/commute/rides/${slug}/request`, { method: 'POST' }),
  getCommuteSchedule: () => request('/commute/schedule'),
  addCommuteSchedule: (data) => request('/commute/schedule', { method: 'POST', body: JSON.stringify(data) }),
};
