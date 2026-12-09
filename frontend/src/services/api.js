/**
 * API Service Client
 * Custom fetch client with automatic token injection and 401 Token Refresh Interception.
 */

let accessToken = localStorage.getItem('accessToken') || null;
let refreshToken = localStorage.getItem('refreshToken') || null;

export const setTokens = (access, refresh) => {
  accessToken = access;
  refreshToken = refresh;
  if (access) {
    localStorage.setItem('accessToken', access);
  } else {
    localStorage.removeItem('accessToken');
  }
  if (refresh) {
    localStorage.setItem('refreshToken', refresh);
  } else {
    localStorage.removeItem('refreshToken');
  }
};

export const getStoredUser = () => {
  const user = localStorage.getItem('user');
  return user ? JSON.parse(user) : null;
};

export const setStoredUser = (user) => {
  if (user) {
    localStorage.setItem('user', JSON.stringify(user));
  } else {
    localStorage.removeItem('user');
  }
};

export const clearTokens = () => {
  setTokens(null, null);
  setStoredUser(null);
};

// Attempt to renew Access Token using Refresh Token
const refreshAccessToken = async () => {
  if (!refreshToken) return null;

  try {
    const response = await fetch('/api/auth/refresh', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ refreshToken }),
    });

    const data = await response.json();
    if (data.success && data.accessToken) {
      setTokens(data.accessToken, refreshToken);
      return data.accessToken;
    } else {
      // Refresh token expired or invalid
      clearTokens();
      window.dispatchEvent(new Event('auth_session_expired'));
      return null;
    }
  } catch (error) {
    console.error('Failed to refresh token:', error);
    return null;
  }
};

/**
 * Base Fetch Wrapper
 */
const request = async (url, options = {}) => {
  options.headers = options.headers || {};
  
  // Set JSON content-type if body is provided and not FormData
  if (options.body && !(options.body instanceof FormData) && !options.headers['Content-Type']) {
    options.headers['Content-Type'] = 'application/json';
  }

  // Inject Access Token if available
  if (accessToken) {
    options.headers['Authorization'] = `Bearer ${accessToken}`;
  }

  try {
    let response = await fetch(url, options);

    // 401 Interception: Access Token expired
    if (response.status === 401 && refreshToken) {
      console.log('Access token expired. Attempting token renewal...');
      const newAccess = await refreshAccessToken();
      
      if (newAccess) {
        // Retry request with new token
        options.headers['Authorization'] = `Bearer ${newAccess}`;
        response = await fetch(url, options);
      }
    }

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || data.errors?.[0]?.msg || 'Something went wrong');
    }

    return data;
  } catch (error) {
    console.error(`API Error on [${url}]:`, error.message);
    throw error;
  }
};

// API Methods
export const api = {
  get: (url, headers = {}) => request(url, { method: 'GET', headers }),
  
  post: (url, body, headers = {}) => request(url, {
    method: 'POST',
    headers,
    body: body instanceof FormData ? body : JSON.stringify(body)
  }),
  
  put: (url, body, headers = {}) => request(url, {
    method: 'PUT',
    headers,
    body: body instanceof FormData ? body : JSON.stringify(body)
  }),
  
  delete: (url, headers = {}) => request(url, { method: 'DELETE', headers }),
};
