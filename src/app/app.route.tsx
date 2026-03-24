import RouteSuspense from '@/components/custom/suspense/route-suspense';
import { APP_ROUTE } from './app.route.constant';
import { renderRoutes } from '@/configs/route.config';
import { lazy } from 'react';
import { Navigate, Routes, type RouteObject } from 'react-router';

// ROUTE PATH CONSTANTS
const { ERROR, ROUTE_NOT_FOUND } = APP_ROUTE;

// ERROR PAGES

const NotFoundPage = lazy(() => import('./errors/not-found-page'));
const ForbiddenPage = lazy(() => import('./errors/forbidden-page'));

// APP ROUTES
export const routes: RouteObject[] = [
  {
    path: ERROR.NOT_FOUND.path,
    element: <RouteSuspense component={NotFoundPage} />,
  },

  {
    path: ERROR.FORBIDDEN.path,
    element: <RouteSuspense component={ForbiddenPage} />,
  },

  {
    path: ROUTE_NOT_FOUND.path,
    element: <Navigate to={APP_ROUTE.ERROR.NOT_FOUND.getHref()} />,
  },
];

// APP ROUTE COMPONENT
export default function AppRoute() {
  return <Routes>{renderRoutes(routes)}</Routes>;
}
