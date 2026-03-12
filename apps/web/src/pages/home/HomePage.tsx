import { css } from "styled-system/css";
import { useRequest } from "ahooks";
import { Link } from "react-router-dom";
import { documentService } from "@/services/document";
import { FileText, Clock } from "lucide-react";

export default function HomePage() {
  const { data: documents, loading } = useRequest(documentService.getDocuments);

  return (
    <div
      className={css({
        padding: "32px",
        maxWidth: "960px",
      })}
    >
      <h1
        className={css({
          fontSize: "24px",
          fontWeight: 600,
          marginBottom: "8px",
          color: "text.primary",
        })}
      >
        欢迎回来 👋
      </h1>
      <p
        className={css({
          fontSize: "14px",
          color: "text.secondary",
          marginBottom: "32px",
        })}
      >
        在这里管理你的知识库和文档
      </p>

      <section>
        <h2
          className={css({
            fontSize: "16px",
            fontWeight: 600,
            marginBottom: "16px",
            color: "text.primary",
            display: "flex",
            alignItems: "center",
            gap: "6px",
          })}
        >
          <Clock size={16} /> 最近编辑
        </h2>

        {loading ? (
          <div className={css({ color: "text.muted", fontSize: "14px" })}>加载中...</div>
        ) : documents && documents.length > 0 ? (
          <div
            className={css({
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
              gap: "16px",
            })}
          >
            {documents.map((doc) => (
              <Link
                key={doc._id}
                to={`/doc/${doc._id}`}
                className={css({
                  display: "flex",
                  flexDirection: "column",
                  padding: "16px",
                  borderRadius: "lg",
                  border: "1px solid",
                  borderColor: "border.default",
                  bg: "bg.surface",
                  textDecoration: "none",
                  transition: "all 0.15s",
                  _hover: {
                    borderColor: "brand.default",
                    boxShadow: "sm",
                    transform: "translateY(-1px)",
                  },
                })}
              >
                <div
                  className={css({
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    marginBottom: "12px",
                  })}
                >
                  <div
                    className={css({
                      color: "brand.default",
                      bg: "brand.50",
                      padding: "6px",
                      borderRadius: "md",
                    })}
                  >
                    <FileText size={18} />
                  </div>
                  <span
                    className={css({
                      fontSize: "15px",
                      fontWeight: 500,
                      color: "text.primary",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    })}
                  >
                    {doc.title || "无标题文档"}
                  </span>
                </div>
                <div
                  className={css({
                    fontSize: "12px",
                    color: "text.muted",
                    marginTop: "auto",
                  })}
                >
                  更新于 {new Date(doc.updatedAt).toLocaleDateString()}
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div
            className={css({
              padding: "32px",
              borderRadius: "lg",
              border: "1px dashed",
              borderColor: "border.default",
              color: "text.muted",
              fontSize: "14px",
              textAlign: "center",
              bg: "bg.muted",
            })}
          >
            暂无文档，点击左侧「新建文档」开始创作
          </div>
        )}
      </section>
    </div>
  );
}
