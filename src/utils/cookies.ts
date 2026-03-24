type SameSite = 'Strict' | 'Lax' | 'None';

type CookieOptions = {
  expires?: Date | number;
  path?: string;
  domain?: string;
  secure?: boolean;
  sameSite?: SameSite;
};

function canUseCookies() {
  return typeof document !== 'undefined';
}

function encode(value: string) {
  return encodeURIComponent(value);
}

function decode(value: string) {
  return decodeURIComponent(value);
}

function buildCookieOptions(options?: CookieOptions) {
  if (!options) {
    return '';
  }

  let cookieOptions = '';

  if (typeof options.expires === 'number') {
    const expiresAt = new Date(Date.now() + options.expires * 864e5);
    cookieOptions += `; Expires=${expiresAt.toUTCString()}`;
  } else if (options.expires instanceof Date) {
    cookieOptions += `; Expires=${options.expires.toUTCString()}`;
  }

  if (options.path) {
    cookieOptions += `; Path=${options.path}`;
  }

  if (options.domain) {
    cookieOptions += `; Domain=${options.domain}`;
  }

  if (options.secure) {
    cookieOptions += '; Secure';
  }

  if (options.sameSite) {
    cookieOptions += `; SameSite=${options.sameSite}`;
  }

  return cookieOptions;
}

export function setCookieData(
  keyName: string,
  value: string,
  options?: CookieOptions,
) {
  if (!canUseCookies()) {
    return;
  }

  try {
    document.cookie = `${encode(keyName)}=${encode(value)}${buildCookieOptions(options)}`;
  } catch (error) {
    console.error(`Error setting cookie '${keyName}':`, error);
  }
}

export function getCookieData(keyName: string) {
  if (!canUseCookies()) {
    return null;
  }

  try {
    const target = `${encode(keyName)}=`;
    const cookies = document.cookie ? document.cookie.split('; ') : [];

    for (const cookie of cookies) {
      if (cookie.startsWith(target)) {
        return decode(cookie.slice(target.length));
      }
    }

    return null;
  } catch (error) {
    console.error(`Error getting cookie '${keyName}':`, error);
    return null;
  }
}

export function deleteCookieData(keyName: string, path = '/') {
  if (!canUseCookies()) {
    return;
  }

  try {
    document.cookie = `${encode(keyName)}=; Expires=Thu, 01 Jan 1970 00:00:00 GMT; Path=${path}`;
  } catch (error) {
    console.error(`Error deleting cookie '${keyName}':`, error);
  }
}

export function clearCookieData() {
  if (!canUseCookies()) {
    return;
  }

  try {
    const cookies = document.cookie ? document.cookie.split('; ') : [];
    for (const cookie of cookies) {
      const cookieName = cookie.split('=')[0];
      document.cookie = `${cookieName}=; Expires=Thu, 01 Jan 1970 00:00:00 GMT; Path=/`;
    }
  } catch (error) {
    console.error('Error clearing cookies:', error);
  }
}
