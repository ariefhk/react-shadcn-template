import { APP_LOCALSTORAGE_PREFIX_KEY } from '@/configs/local-storage.config';
import {
  deleteLocalStorageData,
  getLocalStorageData,
  saveLocalStorageData,
} from '@/utils/local-storage';

export const AUTH_LOCAL_STORAGE = {
  ACCESS_TOKEN: `${APP_LOCALSTORAGE_PREFIX_KEY}access_token`,
  REFRESH_TOKEN: `${APP_LOCALSTORAGE_PREFIX_KEY}refresh_token`,

  getAccessToken: () => {
    return getLocalStorageData(AUTH_LOCAL_STORAGE.ACCESS_TOKEN);
  },

  getRefreshToken: () => {
    return getLocalStorageData(AUTH_LOCAL_STORAGE.REFRESH_TOKEN);
  },

  setAccessToken: (token: string) => {
    saveLocalStorageData(AUTH_LOCAL_STORAGE.ACCESS_TOKEN, token);
  },

  setRefreshToken: (token: string) => {
    saveLocalStorageData(AUTH_LOCAL_STORAGE.REFRESH_TOKEN, token);
  },

  clearTokens: () => {
    deleteLocalStorageData(AUTH_LOCAL_STORAGE.ACCESS_TOKEN);
    deleteLocalStorageData(AUTH_LOCAL_STORAGE.REFRESH_TOKEN);
  },
};
