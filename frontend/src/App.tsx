import { createBrowserRouter, RouterProvider } from "react-router";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/auth/LoginPage";
import SignupPage from "./pages/auth/SignupPage";
import JobsPage from "./pages/JobsPage";
import BrowsePage from "./pages/BrowsePage";
import ProfilePage from "./pages/ProfilePage";
import JobDetailsPage from "./pages/JobDetailsPage";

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
]);

function App() {
  return <RouterProvider router={appRouter} />;
}

export default App;
