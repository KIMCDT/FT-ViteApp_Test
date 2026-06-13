import { createBrowserRouter } from 'react-router-dom';
import { lazy } from 'react';
import { Layout } from '@/components/layout/Layout';
import Home from '@/routes/Home';

const Capabilities = lazy(() => import('@/routes/Capabilities'));
const CapabilityDetail = lazy(() => import('@/routes/CapabilityDetail'));
const Industries = lazy(() => import('@/routes/Industries'));
const CaseStudies = lazy(() => import('@/routes/CaseStudies'));
const Contact = lazy(() => import('@/routes/Contact'));
const NotFound = lazy(() => import('@/routes/NotFound'));

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'capabilities', element: <Capabilities /> },
      { path: 'capabilities/:slug', element: <CapabilityDetail /> },
      { path: 'industries', element: <Industries /> },
      { path: 'case-studies', element: <CaseStudies /> },
      { path: 'contact', element: <Contact /> },
      { path: '*', element: <NotFound /> },
    ],
  },
]);
