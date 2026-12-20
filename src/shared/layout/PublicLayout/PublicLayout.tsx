import React, { Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import { Navbar } from '../Navbar';
import { LoadingScreen } from '@/shared/ui';

/**
 * Persistent layout for public customer-facing pages.
 * Keeps Navbar mounted across lazy route transitions so the active pill animation
 * runs smoothly on initial and subsequent clicks.
 */
export const PublicLayout: React.FC = React.memo(() => {
  return (
    <>
      <Navbar />
      <Suspense fallback={<LoadingScreen fullScreen message="Loading Jeevayurniketan..." />}>
        <Outlet />
      </Suspense>
    </>
  );
});

PublicLayout.displayName = 'PublicLayout';
