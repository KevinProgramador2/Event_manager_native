import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS } from '../constants/storage';

const ipServidor = process.env.EXPO_PUBLIC_SEU_IP_LOCAL;
const portaServidor = process.env.EXPO_PUBLIC_PORTA_API || '8080';

const formatarBaseURL = (): string => {
  if (!ipServidor) return '';
  const ipLimpo = ipServidor.trim();
  if (ipLimpo.startsWith('http://') || ipLimpo.startsWith('https://')) {
    return `${ipLimpo}:${portaServidor}`;
  }
  return `http://${ipLimpo}:${portaServidor}`;
};

const BASE_URL = formatarBaseURL();

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(
  async (config) => {
    try {
      const token = await AsyncStorage.getItem(STORAGE_KEYS.TOKEN);
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    } catch (error) {}
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default api;
