import { APP_ROUTE } from '@/app/app.route.constant';
import { API_URL } from '@/configs/api.config';
import { AUTH_LOCAL_STORAGE } from '@/features/auths/utils/auth-local-storage';
import { browserNavigate } from '@/utils/browser';
import Axios, { type InternalAxiosRequestConfig } from 'axios';

function authRequestInterceptor(config: InternalAxiosRequestConfig) {
  const accessToken = AUTH_LOCAL_STORAGE.getAccessToken();
  if (accessToken) {
    config.headers!.authorization = `Bearer ${accessToken}`;
  }
  return config;
}

export const apiClient = Axios.create({
  baseURL: API_URL,
});

apiClient.interceptors.request.use(authRequestInterceptor);
apiClient.interceptors.response.use(
  response => {
    return response.data;
  },
  error => {
    const message = error.response?.data?.message || error.message;
    console.error('API Error AXIOS:', message);

    if (error.response?.status === 401) {
      const searchParams = new URLSearchParams();
      const redirectTo =
        searchParams.get('redirectTo') || window.location.pathname;
      browserNavigate(APP_ROUTE.AUTH.SIGN_IN.getHref(redirectTo));
    }

    return Promise.reject(error);
  },
);
