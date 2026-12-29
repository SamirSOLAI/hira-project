import { createBrowserRouter } from "react-router";
import App from "./App";
import MainLayout from "./layouts/MainLayout";
import Homepage from "./pages/homepage";
import SignInPage from "./pages/SignInPage";
import SignUpPage from "./pages/SignUpPage";
import SearchPage from "./pages/SearchPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        element: <MainLayout />,
        children: [
          { index: true, element: <Homepage /> },
          { path: "discover", element: <SearchPage /> },
        ],
      },
      { path: "signin", element: <SignInPage /> },
      { path: "signup", element: <SignUpPage /> },
    ],
  },
]);
