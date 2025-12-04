import axios from 'axios';

const sendRequest = async (method, url, data = null, headers = {}) => {
  try {
    const authToken = localStorage.getItem('token');

    if (authToken) {
      const defaultHeaders = {
        Authorization: `Bearer ${authToken}`,
        'Content-Type': 'application/json',
        ...headers,
      };

      const config = {
        method,
        url,
        headers: defaultHeaders,
      };

      if (method === 'get') {
        config.params = data; // Attach query parameters for GET requests
      } else {
        config.data = data; // Attach request data for other methods
      }

      const response = await axios(config);

      return response.data;
    } else {
      throw new Error('Authentication token not found.');
    }
  } catch (error) {
    console.error('Error:', error.message);
    throw error;
  }
};

export default sendRequest;
