import { useState } from "react";
import { css } from "styled-system/css";
import { Home, Trash2, Plus, LogOut, User, RefreshCw } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { useUserStore } from "@/stores";
import { documentService } from "@/services/document";
import { useDocumentTree } from "@/hooks/useDocumentTree";
import DirectoryTree from "./DirectoryTree";

export default function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useUserStore();
  const [creating, setCreating] = useState(false);
  const { treeData, loading, refresh } = useDocumentTree();

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  const handleCreateDocument = async () => {
    try {
      setCreating(true);
      const newDoc = await documentService.createDocument("无标题文档");
      await refresh(); // 创建后刷新树
      navigate(`/doc/${newDoc._id}`);
    } catch (error) {
      console.error("创建文档失败:", error);
    } finally {
      setCreating(false);
    }
  };

  return (
    <aside
      className={css({
        width: "250px",
        bg: "bg.surface",
        borderRight: "1px solid",
        borderColor: "border.default",
        display: "flex",
        flexDirection: "column",
        flexShrink: 0,
      })}
    >
      {/* Top section wrapper */}
      <div className={css({ flex: 1, padding: "12px 0", display: "flex", flexDirection: "column", overflow: "hidden" })}>
        {/* Logo / Brand */}
        <div
          className={css({
            padding: "8px 16px 20px",
            fontSize: "18px",
            fontWeight: 700,
            color: "brand.default",
            letterSpacing: "-0.02em",
          })}
        >
          📄 Lcrk
        </div>

        {/* Global Navigation */}
        <div className={css({ padding: "0 8px 16px", borderBottom: "1px solid", borderColor: "border.default", marginBottom: "16px" })}>
          <button
            onClick={() => navigate("/home")}
            className={css({
              display: "flex",
              alignItems: "center",
              gap: "10px",
              width: "100%",
              padding: "8px",
              borderRadius: "md",
              fontSize: "14px",
              color: location.pathname === "/home" ? "brand.default" : "text.secondary",
              bg: location.pathname === "/home" ? "bg.muted" : "transparent",
              border: "none",
              cursor: "pointer",
              transition: "all 0.15s",
              _hover: { bg: "bg.muted", color: "text.primary" },
            })}
          >
            <Home size={18} /> 首页
          </button>
          <button
            className={css({
              display: "flex",
              alignItems: "center",
              gap: "10px",
              width: "100%",
              padding: "8px",
              borderRadius: "md",
              fontSize: "14px",
              color: "text.secondary",
              bg: "transparent",
              border: "none",
              cursor: "pointer",
              transition: "all 0.15s",
              _hover: { bg: "bg.muted", color: "text.primary" },
            })}
          >
            <Trash2 size={18} /> 回收站
          </button>
        </div>

        {/* Tree Section Header */}
        <div className={css({ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 16px 8px" })}>
          <span className={css({ fontSize: "12px", fontWeight: 600, color: "text.muted" })}>
            我的文件
          </span>
          <div className={css({ display: "flex", gap: "4px" })}>
            <button
              onClick={refresh}
              className={css({
                padding: "4px",
                color: "text.muted",
                bg: "transparent",
                border: "none",
                cursor: "pointer",
                borderRadius: "sm",
                _hover: { bg: "bg.muted", color: "text.primary" },
              })}
              title="刷新目录"
            >
              <RefreshCw size={14} className={css({ animation: loading ? "spin 1s linear infinite" : "none" })} />
            </button>
            <button
              disabled={creating}
              onClick={handleCreateDocument}
              className={css({
                padding: "4px",
                color: "text.muted",
                bg: "transparent",
                border: "none",
                cursor: creating ? "not-allowed" : "pointer",
                borderRadius: "sm",
                _hover: { bg: "bg.muted", color: "brand.default" },
                opacity: creating ? 0.5 : 1,
              })}
              title="新建文档"
            >
              <Plus size={16} />
            </button>
          </div>
        </div>

        {/* Directory Tree Scrollable Area */}
        <div className={css({ flex: 1, overflowY: "auto", overflowX: "hidden" })}>
          <DirectoryTree treeData={treeData} loading={loading} onRefresh={refresh} />
        </div>
      </div>

      {/* Bottom section: User Profile */}
      <div
        className={css({
          padding: "16px",
          borderTop: "1px solid",
          borderColor: "border.default",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        })}
      >
        <div
          className={css({
            display: "flex",
            alignItems: "center",
            gap: "8px",
            overflow: "hidden",
          })}
        >
          <div
            className={css({
              width: "32px",
              height: "32px",
              borderRadius: "full",
              bg: "brand.100",
              color: "brand.default",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            })}
          >
            <User size={18} />
          </div>
          <div
            className={css({
              display: "flex",
              flexDirection: "column",
              overflow: "hidden",
            })}
          >
            <span
              className={css({
                fontSize: "14px",
                fontWeight: 600,
                color: "text.primary",
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              })}
            >
              {user?.name || "未知用户"}
            </span>
            <span
              className={css({
                fontSize: "12px",
                color: "text.muted",
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              })}
            >
              {user?.email}
            </span>
          </div>
        </div>

        <button
          onClick={handleLogout}
          title="退出登录"
          className={css({
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: "32px",
            height: "32px",
            borderRadius: "md",
            border: "none",
            bg: "transparent",
            color: "text.secondary",
            cursor: "pointer",
            transition: "all 0.15s",
            _hover: {
              bg: "danger",
              color: "white",
            },
          })}
        >
          <LogOut size={16} />
        </button>
      </div>
    </aside>
  );
}

