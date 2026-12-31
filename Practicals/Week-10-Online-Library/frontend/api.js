import axios from 'axios';

const client = axios.create({ baseURL: import.meta.env.VITE_LIBRARY_API || '/library-api' });

client.interceptors.response.use(response => response, error => {
  if (axios.isCancel(error)) throw error;
  throw new Error(error.response?.data?.error || 'The library API is unavailable. Check the backend connection.');
});

export async function getBookData(path, signal) {
  const response = await client.get(path, { signal });
  return response.data;
}

export async function saveBook(path, data) {
  const response = await client.post(path, data);
  return response.data;
}
