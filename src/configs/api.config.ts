import { IS_APP_PRODUCTION } from '@/configs/app.config';

// Use Vite environment variables for API URLs
const URL_PROD = import.meta.env.VITE_API_URL_PROD;
const URL_DEV = import.meta.env.VITE_API_URL_DEV;

export const API_URL = IS_APP_PRODUCTION ? URL_PROD : URL_DEV;
