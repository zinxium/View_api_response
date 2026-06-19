import axios from 'axios';

export const apiClient = axios.create({
  baseURL: 'https://truth-dare.p.rapidapi.com',
  timeout: 10000,
  headers: {
    'x-rapidapi-key': import.meta.env.VITE_RAPIDAPI_KEY,
    'x-rapidapi-host': import.meta.env.VITE_RAPIDAPI_HOST
  }
});

// Interceptor for error handling
apiClient.interceptors.response.use(
  response => response,
  error => {
    if (error.response?.status === 403) {
      console.error('API Key is invalid or expired. Please check your .env file.');
    }
    if (error.response?.status === 429) {
      console.error('Rate limit exceeded. Please wait before making another request.');
    }
    return Promise.reject(error);
  }
);

export const fetchTruths = async (retries = 3) => {
  for (let i = 0; i < retries; i++) {
    try {
      const response = await apiClient.get('/truthDareApi/truth/all');
      return response.data;
    } catch (error) {
      if (i === retries - 1) throw error;
      // Exponential backoff
      await new Promise(resolve => setTimeout(resolve, 2000 * Math.pow(2, i)));
    }
  }
};
