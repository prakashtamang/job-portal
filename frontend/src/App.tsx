import { createBrowserRouter, RouterProvider } from "react-router";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/auth/LoginPage";
import SignupPage from "./pages/auth/SignupPage";
import JobsPage from "./pages/JobsPage";
import BrowsePage from "./pages/BrowsePage";
import ProfilePage from "./pages/ProfilePage";
import JobDetailsPage from "./pages/JobDetailsPage";
import CompaniesPage from "./pages/admin/CompaniesPage";
import AdminJobsPage from "./pages/admin/AdminJobsPage";
import CompanyCreate from "./pages/admin/CompanyCreate";
import CompanySetup from "./pages/admin/CompanySetup";
import PostJobPage from "./pages/admin/PostJobPage";
import ApplicantsPage from "./pages/admin/ApplicantsPage";
import NotFoundPage from "./pages/NotFoundPage";
import ProtectedRoute from "./pages/admin/ProtectedRoute";

const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <HomePage />,
  },
  {
    path: "/login",
    element: <LoginPage />,
  },
  { path: "/signup", element: <SignupPage /> },

  { path: "/jobs", element: <JobsPage /> },
  { path: "/browse", element: <BrowsePage /> },
  {
    path: "/profile",
    element: <ProfilePage />,
  },
  {
    path: "/jobs/:id",
    element: <JobDetailsPage />,
  },

  { path: "*", element: <NotFoundPage /> },

  // Admin Page
  {
    path: "/admin/companies",
    element: (
      <ProtectedRoute>
        <CompaniesPage />
      </ProtectedRoute>
    ),
  },
  {
    path: "/admin/companies/create",
    element: (
      <ProtectedRoute>
        <CompanyCreate />
      </ProtectedRoute>
    ),
  },
  {
    path: "/admin/companies/:id",
    element: (
      <ProtectedRoute>
        <CompanySetup />
      </ProtectedRoute>
    ),
  },
  {
    path: "/admin/jobs",
    element: (
      <ProtectedRoute>
        <AdminJobsPage />
      </ProtectedRoute>
    ),
  },
  {
    path: "/admin/jobs/create",
    element: (
      <ProtectedRoute>
        <PostJobPage />
      </ProtectedRoute>
    ),
  },

  {
    path: "/admin/jobs/:id/applicants",
    element: (
      <ProtectedRoute>
        <ApplicantsPage />
      </ProtectedRoute>
    ),
  },
]);

function App() {
  return <RouterProvider router={appRouter} />;
}

export default App;
