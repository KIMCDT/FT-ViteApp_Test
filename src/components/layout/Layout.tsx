import { Suspense } from 'react';
import { Outlet, ScrollRestoration } from 'react-router-dom';
import { Nav } from './Nav';
import { Footer } from './Footer';
import { PageTransition } from './PageTransition';
import { RouteSkeleton } from '@/components/ui/Skeleton';

export function Layout() {
  return (
    <div className="flex min-h-full flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-50 focus:rounded focus:bg-brand focus:px-3 focus:py-1.5 focus:text-sm focus:text-ink"
      >
        Skip to content
      </a>
      <Nav />
      <main id="main" className="flex-1">
        <Suspense fallback={<RouteSkeleton />}>
          <PageTransition>
            <Outlet />
          </PageTransition>
        </Suspense>
      </main>
      <Footer />
      <ScrollRestoration />
    </div>
  );
}
