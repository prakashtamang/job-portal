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

  // Admin Page
  {
    path: "/admin/companies",
    element: <CompaniesPage />,
  },
  {
    path: "/admin/companies/create",
    element: <CompanyCreate />,
  },
  {
    path: "/admin/companies/:id",
    element: <CompanySetup />,
  },
  {
    path: "/admin/jobs",
    element: <AdminJobsPage />,
  },
  {
    path: "/admin/jobs/create",
    element: <PostJobPage />,
  },

  {
    path: "/admin/jobs/:id/applicants",
    element: <ApplicantsPage />,
  },
]);

function App() {
  return <RouterProvider router={appRouter} />;
}

export default App;
