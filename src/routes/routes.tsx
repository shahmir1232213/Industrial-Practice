import { useSelector } from 'react-redux';
import {
  Navigate,
  createBrowserRouter,
  RouterProvider,
} from 'react-router-dom';

import Login from '../containers/Auth/Login/index';
import Dashboard from '../containers/Dashboard/index';
import type { RootState } from '../store';

const AppRoutes = (): JSX.Element => {
  const { isAuthenticated } = useSelector(
    (state: RootState) => state.auth,
  );

  const router = createBrowserRouter([
    {
      path: '/login',
      element: !isAuthenticated ? (
        <Login />
      ) : (
        <Navigate to="/dashboard" />
      ),
    },

    {
      path: '/dashboard',
      element: isAuthenticated ? (
        <Dashboard />
      ) : (
        <Navigate to="/login" />
      ),
    },

    {
      path: '/',
      element: (
        <Navigate
          to={isAuthenticated ? '/dashboard' : '/login'}
        />
      ),
    },
  ]);

  return <RouterProvider router={router} />;
};

export default AppRoutes;