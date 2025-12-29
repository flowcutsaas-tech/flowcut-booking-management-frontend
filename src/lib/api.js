import axios from 'axios';

const tenant = window.location.pathname.split('/')[1];

const api = axios.create({
  baseURL: `http://127.0.0.1:8010/api/${tenant}`,
  withCredentials: true,
});

export default api;
