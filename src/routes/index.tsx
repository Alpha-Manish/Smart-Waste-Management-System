import { lazy, Suspense } from 'react';
import { useRoutes } from 'react-router-dom';
import { CitizenLayout } from '../layouts/CitizenLayout';
import { AdminLayout } from '../layouts/AdminLayout';
import { NotFound } from '../pages/NotFound';
import { ProtectedRoute } from '../components/ProtectedRoute';
import { AdminRoute } from '../components/AdminRoute';

// Lazy loaded page components
const Login = lazy(() => import('../pages/Login'));
const ResetPassword = lazy(() => import('../pages/ResetPassword'));
const Register = lazy(() => import('../pages/Register'));
const Unauthorized = lazy(() => import('../pages/Unauthorized'));
const LandingPage = lazy(() => import('../pages/LandingPage'));
const CitizenDashboard = lazy(() => import('../pages/CitizenDashboard'));
const CitizenProfile = lazy(() => import('../pages/CitizenProfile'));
const AdminDashboard = lazy(() => import('../pages/AdminDashboard'));
const ReportComplaint = lazy(() => import('../pages/ReportComplaint'));
const MyComplaints = lazy(() => import('../pages/MyComplaints'));
const ComplaintDetails = lazy(() => import('../pages/ComplaintDetails'));
const SmartBinMonitoring = lazy(() => import('../pages/SmartBinMonitoring'));
const AddBin = lazy(() => import('../pages/AddBin'));
const EditBin = lazy(() => import('../pages/EditBin'));
const BinDetails = lazy(() => import('../pages/BinDetails'));
const AnalyticsDashboard = lazy(() => import('../pages/AnalyticsDashboard'));
const AdminComplaints = lazy(() => import('../pages/AdminComplaints'));
const AdminComplaintDetails = lazy(() => import('../pages/AdminComplaintDetails'));
const AIPredictions = lazy(() => import('../pages/AIPredictions'));
const PredictionDetails = lazy(() => import('../pages/PredictionDetails'));
const RouteOptimization = lazy(() => import('../pages/RouteOptimization'));
const SDGReports = lazy(() => import('../pages/SDGReports'));
const AdminProfile = lazy(() => import('../pages/AdminProfile'));

// Reusable loading fallback
const PageLoader = () => (
  <div className="flex h-[50vh] items-center justify-center">
    <div className="h-8 w-8 animate-spin rounded-full border-4 border-emerald-600 border-t-transparent" />
  </div>
);

export const AppRoutes = () => {
  const routes = useRoutes([
    {
      path: '/',
      element: (
        <Suspense fallback={<PageLoader />}>
          <LandingPage />
        </Suspense>
      ),
    },
    {
      path: '/login',
      element: (
        <Suspense fallback={<PageLoader />}>
          <Login />
        </Suspense>
      ),
    },
    {
      path: '/reset-password',
      element: (
        <Suspense fallback={<PageLoader />}>
          <ResetPassword />
        </Suspense>
      ),
    },
    {
      path: '/register',
      element: (
        <Suspense fallback={<PageLoader />}>
          <Register />
        </Suspense>
      ),
    },
    {
      path: '/unauthorized',
      element: (
        <Suspense fallback={<PageLoader />}>
          <Unauthorized />
        </Suspense>
      ),
    },
    {
      path: '/citizen',
      element: <ProtectedRoute allowedRoles={['citizen', 'admin']} redirectPath="/login" />,
      children: [
        {
          element: <CitizenLayout />,
          children: [
        {
          index: true,
          element: (
            <Suspense fallback={<PageLoader />}>
              <CitizenDashboard />
            </Suspense>
          ),
        },
        {
          path: 'report',
          element: (
            <Suspense fallback={<PageLoader />}>
              <ReportComplaint />
            </Suspense>
          ),
        },
        {
          path: 'complaints',
          element: (
            <Suspense fallback={<PageLoader />}>
              <MyComplaints />
            </Suspense>
          ),
        },
        {
          path: 'complaints/:id',
          element: (
            <Suspense fallback={<PageLoader />}>
              <ComplaintDetails />
            </Suspense>
          ),
        },
        {
          path: 'profile',
          element: (
            <Suspense fallback={<PageLoader />}>
              <CitizenProfile />
            </Suspense>
          ),
        },
      ]
    }
  ]
},
    {
      path: '/admin',
      element: <AdminRoute />,
      children: [
        {
          element: <AdminLayout />,
          children: [
        {
          index: true,
          element: (
            <Suspense fallback={<PageLoader />}>
              <AdminDashboard />
            </Suspense>
          ),
        },
        {
          path: 'bins',
          element: (
            <Suspense fallback={<PageLoader />}>
              <SmartBinMonitoring />
            </Suspense>
          ),
        },
        {
          path: 'bins/add',
          element: (
            <Suspense fallback={<PageLoader />}>
              <AddBin />
            </Suspense>
          ),
        },
        {
          path: 'bins/edit/:id',
          element: (
            <Suspense fallback={<PageLoader />}>
              <EditBin />
            </Suspense>
          ),
        },
        {
          path: 'bins/:id',
          element: (
            <Suspense fallback={<PageLoader />}>
              <BinDetails />
            </Suspense>
          ),
        },
        {
          path: 'analytics',
          element: (
            <Suspense fallback={<PageLoader />}>
              <AnalyticsDashboard />
            </Suspense>
          ),
        },
        {
          path: 'predictions',
          element: (
            <Suspense fallback={<PageLoader />}>
              <AIPredictions />
            </Suspense>
          ),
        },
        {
          path: 'predictions/:id',
          element: (
            <Suspense fallback={<PageLoader />}>
              <PredictionDetails />
            </Suspense>
          ),
        },
        {
          path: 'routes',
          element: (
            <Suspense fallback={<PageLoader />}>
              <RouteOptimization />
            </Suspense>
          ),
        },
        {
          path: 'sdg-report',
          element: (
            <Suspense fallback={<PageLoader />}>
              <SDGReports />
            </Suspense>
          ),
        },
        {
          path: 'complaints',
          element: (
            <Suspense fallback={<PageLoader />}>
              <AdminComplaints />
            </Suspense>
          ),
        },
        {
          path: 'complaints/:id',
          element: (
            <Suspense fallback={<PageLoader />}>
              <AdminComplaintDetails />
            </Suspense>
          ),
        },
        {
          path: 'profile',
          element: (
            <Suspense fallback={<PageLoader />}>
              <AdminProfile />
            </Suspense>
          ),
        },
      ]
    }
  ]
},
    {
      path: '*',
      element: <NotFound />,
    },
  ]);

  return routes;
};
