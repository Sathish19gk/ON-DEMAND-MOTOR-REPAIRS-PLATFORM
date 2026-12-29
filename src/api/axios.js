// Using native fetch instead of axios to avoid dependency installation issues
const BASE_URL = import.meta.env.VITE_BACKEND_URL ? `${import.meta.env.VITE_BACKEND_URL}/api` : 'http://localhost:8081/api';

const client = {
  async post(url, data) {
    const token = localStorage.getItem('token');
    const response = await fetch(`${BASE_URL}${url}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { 'Authorization': `Bearer ${token}` } : {})
      },
      body: JSON.stringify(data)
    });

    if (!response.ok) {
      const errorData = await response.text();
      const error = new Error(errorData || 'Request failed');
      try {
        error.response = { data: JSON.parse(errorData) };
      } catch {
        error.response = { data: errorData };
      }
      throw error;
    }

    return { data: await response.json() };
  },

  async get(url) {
    const token = localStorage.getItem('token');
    const response = await fetch(`${BASE_URL}${url}`, {
      method: 'GET',
      headers: {
        ...(token ? { 'Authorization': `Bearer ${token}` } : {})
      }
    });

    if (!response.ok) {
      const errorData = await response.text();
      const error = new Error(errorData || 'Request failed');
      error.response = { data: errorData };
      throw error;
    }

    return { data: await response.json() };
  },

  async put(url, data = {}) {
    const token = localStorage.getItem('token');
    const response = await fetch(`${BASE_URL}${url}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { 'Authorization': `Bearer ${token}` } : {})
      },
      body: JSON.stringify(data)
    });

    if (!response.ok) {
      const errorData = await response.text();
      const error = new Error(errorData || 'Request failed');
      error.response = { data: errorData };
      throw error;
    }

    return { data: await response.json() };
  },

  async delete(url) {
    const token = localStorage.getItem('token');
    const response = await fetch(`${BASE_URL}${url}`, {
      method: 'DELETE',
      headers: {
        ...(token ? { 'Authorization': `Bearer ${token}` } : {})
      }
    });

    if (!response.ok) {
      const errorData = await response.text();
      const error = new Error(errorData || 'Request failed');
      error.response = { data: errorData };
      throw error;
    }

    return { data: await response.json() };
  }
};

export default client;
