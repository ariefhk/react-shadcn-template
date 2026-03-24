export const APP_ROUTE = {
  AUTH: {
    ROOT: {
      path: 'auth',
      getHref: () => '/auth',
    },

    SIGN_IN: {
      path: 'sign-in',
      getHref: (redirectTo?: string | null) =>
        `/auth/sign-in${redirectTo ? `?redirectTo=${encodeURIComponent(redirectTo)}` : ''}`,
    },
  },

  APP: {
    ROOT: {
      path: '/',
      getHref: () => '/',
    },

    ANALYTICS: {
      path: 'analytics',
      getHref: () => '/analytics',
    },
  },

  TESTING: {
    DESIGN_SYSTEM: {
      path: 'design-system',
      getHref: () => '/design-system',
    },
  },

  ERROR: {
    NOT_FOUND: {
      path: '404',
      getHref: () => '/404',
    },
    FORBIDDEN: {
      path: '403',
      getHref: () => '/403',
    },
    UNAUTHORIZED: {
      path: '401',
      getHref: () => '/401',
    },
  },

  ROUTE_NOT_FOUND: {
    path: '*',
    getHref: () => '*',
  },
} as const;
