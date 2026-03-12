import { createBrowserRouter, Navigate, Outlet } from "react-router-dom";
import AppLayout from "@/components/layout/AppLayout";
import AuthGuard from "@/components/layout/AuthGuard";
import HomePage from "@/pages/home/HomePage";
import EditorPage from "@/pages/editor/EditorPage";
import LoginPage from "@/pages/login/LoginPage";
import { useUserStore } from "@/stores";

// 这是一个反向守卫：如果已经登录了，就不能再访问登录页
function PublicGuard() {
  const token = useUserStore((s) => s.token);
  if (token) {
    return <Navigate to="/home" replace />;
  }
  return <Outlet />;
}

const router = createBrowserRouter([
  {
    element: <PublicGuard />,
    children: [
      {
        path: "/login",
        element: <LoginPage />,
      },
    ],
  },
  {
    element: <AuthGuard />,
    children: [
      {
        path: "/",
        element: <AppLayout />,
        children: [
          {
            index: true,
            element: <Navigate to="/home" replace />,
          },
          {
            path: "home",
            element: <HomePage />,
          },
          {
            path: "doc/:docId",
            element: <EditorPage />,
          },
        ],
      },
    ],
  },
]);

export default router;
