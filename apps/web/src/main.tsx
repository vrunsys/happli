import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import Home from "./pages/Home.tsx";
import Auth from "./pages/Auth.tsx";
import onBoardLayout from "./layouts/onBoardLayout.tsx";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import { ClerkProvider } from "@clerk/react";
import CallBack from "./pages/ossCallBack.tsx";

const router = createBrowserRouter([
  {
    Component: onBoardLayout,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "/auth",
        element: <Auth/>,
      },
      {
        path: "/sso-callback",
        element: <CallBack/>
      }
    ],
  },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ClerkProvider>
      <RouterProvider router={router} />
    </ClerkProvider>
  </StrictMode>,
);
