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

async function request(endpoint, options = {}) {
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {})
  };

  const token = getAuthToken();
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || 'Something went wrong');
  }

  return data;
}

export const api = {
  // Auth
  register: (userData) => request('/auth/register', { method: 'POST', body: JSON.stringify(userData) }),
  login: (credentials) => request('/auth/login', { method: 'POST', body: JSON.stringify(credentials) }),
  getMe: () => request('/auth/me'),

  // Users & Profiles
  getUsers: (params = {}) => {
    const q = new URLSearchParams(params).toString();
    return request(`/users?${q}`);
  },
  getUserById: (id) => request(`/users/${id}`),
  updateProfile: (profileData) => request('/users/profile', { method: 'PUT', body: JSON.stringify(profileData) }),

  // Posts
  getPosts: (params = {}) => {
    const q = new URLSearchParams(params).toString();
    return request(`/posts?${q}`);
  },
  createPost: (postData) => request('/posts', { method: 'POST', body: JSON.stringify(postData) }),
  deletePost: (id) => request(`/posts/${id}`, { method: 'DELETE' }),
  toggleLike: (id) => request(`/posts/${id}/like`, { method: 'POST' }),
  toggleSave: (id) => request(`/posts/${id}/save`, { method: 'POST' }),
  getComments: (id) => request(`/posts/${id}/comments`),
  addComment: (id, content) => request(`/posts/${id}/comments`, { method: 'POST', body: JSON.stringify({ content }) }),

  // Clubs
  getClubs: (params = {}) => {
    const q = new URLSearchParams(params).toString();
    return request(`/clubs?${q}`);
  },
  getClubById: (id) => request(`/clubs/${id}`),
  toggleClubJoin: (id) => request(`/clubs/${id}/join`, { method: 'POST' }),

  // Events
  getEvents: (params = {}) => {
    const q = new URLSearchParams(params).toString();
    return request(`/events?${q}`);
  },
  getEventById: (id) => request(`/events/${id}`),
  toggleRsvp: (id, status = 'attending') => request(`/events/${id}/rsvp`, { method: 'POST', body: JSON.stringify({ status }) }),

  // News
  getNews: (params = {}) => {
    const q = new URLSearchParams(params).toString();
    return request(`/news?${q}`);
  },
  getNewsById: (id) => request(`/news/${id}`),

  // Food
  getFoodVenues: (params = {}) => {
    const q = new URLSearchParams(params).toString();
    return request(`/food?${q}`);
  },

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
  searchAll: (q) => request(`/search?q=${encodeURIComponent(q)}`)
};
