class API {
  constructor(baseURL, config = {}) {
    this.baseURL = baseURL;
    this.defaultConfig = {
      headers: {
        'Content-Type': 'application/json',
        ...config.headers
      }
    };
  }

  async request(endpoint, options = {}) {
    try {
      const response = await fetch(`${this.baseURL}${endpoint}`, {
        ...this.defaultConfig,
        ...options,
        headers: {
          ...this.defaultConfig.headers,
          ...options.headers
        }
      });

      if (!response.ok) {
        throw new Error(`Ошибка: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  }

  // CREATE
  create(endpoint, data, config = {}) {
    return this.request(endpoint, {
      method: 'POST',
      body: JSON.stringify(data),
      ...config
    });
  }

  // READ (GET ALL)
  getAll(endpoint, config = {}) {
    return this.request(endpoint, {
      method: 'GET',
      ...config
    });
  }

  // READ (GET BY ID)
  getById(endpoint, id, config = {}) {
    return this.request(`${endpoint}/${id}`, {
      method: 'GET',
      ...config
    });
  }

  // UPDATE
  update(endpoint, id, data, config = {}) {
    return this.request(`${endpoint}/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
      ...config
    });
  }

  // DELETE
  delete(endpoint, id, config = {}) {
    return this.request(`${endpoint}/${id}`, {
      method: 'DELETE',
      ...config
    });
  }
}

const api = new API('https://jsonplaceholder.typicode.com');

api.getAll('/posts')
  .then(data => console.log('GET ALL:', data));

api.getById('/posts', 1)
  .then(data => console.log('GET BY ID:', data));

api.create('/posts', {
  title: 'Test',
  body: 'Hello',
  userId: 1
}).then(data => console.log('CREATE:', data));

api.update('/posts', 1, {
  title: 'Updated title'
}).then(data => console.log('UPDATE:', data));

api.delete('/posts', 1)
  .then(data => console.log('DELETE:', data));