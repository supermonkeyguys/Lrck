import { Navigate, Outlet } from "react-router-dom";
import { useUserStore } from "@/stores";

export default function AuthGuard() {
  const token = useUserStore((s) => s.token);

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}
