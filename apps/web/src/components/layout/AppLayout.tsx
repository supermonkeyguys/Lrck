import { Outlet } from "react-router-dom";
import { css } from "styled-system/css";
import Sidebar from "./Sidebar";

export default function AppLayout() {
  return (
    <div
      className={css({
        display: "flex",
        minHeight: "100vh",
        bg: "bg.canvas",
        color: "text.primary",
        fontFamily: "body",
      })}
    >
      <Sidebar />
      <main
        className={css({
          flex: 1,
          overflow: "auto",
        })}
      >
        <Outlet />
      </main>
    </div>
  );
}
