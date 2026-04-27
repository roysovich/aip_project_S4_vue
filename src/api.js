const API_URL = 'http://localhost:3001/api';

export const adsApi = {
  async getAll() {
    const response = await fetch(`${API_URL}/ads`);
    return response.json();
  },
  
  async getById(id) {
    const response = await fetch(`${API_URL}/ads/${id}`);
    return response.json();
  },
  
  async getByUserId(userId) {
    const response = await fetch(`${API_URL}/ads/user/${userId}`);
    return response.json();
  },
  
  async create(ad) {
    const response = await fetch(`${API_URL}/ads`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(ad)
    });
    return response.json();
  },
  
  async update(id, ad) {
    const response = await fetch(`${API_URL}/ads/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(ad)
    });
    return response.json();
  },
  
  async delete(id) {
    const response = await fetch(`${API_URL}/ads/${id}`, {
      method: 'DELETE'
    });
    return response.json();
  }
};

export const usersApi = {
  async create(user) {
    const response = await fetch(`${API_URL}/users`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(user)
    });
    return response.json();
  },
  
  async getByEmail(email) {
    const response = await fetch(`${API_URL}/users/${email}`);
    return response.json();
  }
};
