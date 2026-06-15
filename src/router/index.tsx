import React, { lazy, Suspense } from 'react';
import { RouteObject, useRoutes, Navigate } from 'react-router-dom';
import { currentConfig, getEnabledPlugins } from '@/configs';
import { AuthGuard, MicroAppLoader } from '@/components';

const Layout = lazy(() => import('@/components/Layout'));
const Dashboard = lazy(() => import('@/features/dashboard'));
const Login = lazy(() => import('@/features/auth'));
const PluginList = lazy(() => import('@/features/plugins'));

export const AppRouter: React.FC = () => {
  const enabledPlugins = getEnabledPlugins();

  const pluginRoutes: RouteObject[] = enabledPlugins.map((plugin) => ({
    path: plugin.menu.path.replace(/^\//, ''),
    element: <MicroAppLoader pluginId={plugin.id} />,
  }));

  const routes: RouteObject[] = [
    {
      path: '/login',
      element: (
        <Suspense fallback={<div>Loading Login...</div>}>
          <Login onLogin={(username, password) => {
            console.log('Login attempt:', username, password);
            localStorage.setItem('isLoggedIn', 'true');
            localStorage.setItem('username', username);
            window.location.href = '/';
          }} />
        </Suspense>
      ),
    },
    {
      path: '/',
      element: (
        <Suspense fallback={<div>Loading Layout...</div>}>
          <AuthGuard>
            <Layout />
          </AuthGuard>
        </Suspense>
      ),
      children: [
        { index: true, element: <Navigate to="dashboard" replace /> },
        {
          path: 'dashboard',
          element: (
            <Suspense fallback={<div>Loading Dashboard...</div>}>
              <Dashboard />
            </Suspense>
          ),
        },
        ...pluginRoutes,
        {
          path: 'plugins',
          element: (
            <Suspense fallback={<div>Loading Plugin List...</div>}>
              <PluginList />
            </Suspense>
          ),
        },
        { path: '*', element: <Navigate to="dashboard" replace /> },
      ],
    },
  ];

  return useRoutes(routes);
};