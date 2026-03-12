import { EditorContent, type Editor } from "@tiptap/react";
import { css } from "styled-system/css";
import { EditorBubbleMenu } from "./EditorBubbleMenu";

interface TipTapEditorProps {
  editor: Editor | null;
}

export default function TipTapEditor({ editor }: TipTapEditorProps) {
  if (!editor) {
    return (
      <div className={css({ padding: "32px", color: "text.muted", fontStyle: "italic" })}>
        编辑器加载中...
      </div>
    );
  }

  return (
    <div
      className={css({
        bg: "bg.canvas",
        position: "relative",
      })}
    >
      <EditorBubbleMenu editor={editor} />
      <EditorContent
        editor={editor}
        className={css({
          "& .lcrk-editor-content": {
            outline: "none",
            padding: "32px 48px",
            minHeight: "calc(100vh - 120px)",
            fontSize: "15px",
            lineHeight: 1.8,
            color: "text.primary",
            fontFamily: "body",
          },
          /* 标题 */
          "& .lcrk-editor-content h1": {
            fontSize: "28px",
            fontWeight: 700,
            margin: "24px 0 8px",
            lineHeight: 1.4,
          },
          "& .lcrk-editor-content h2": {
            fontSize: "22px",
            fontWeight: 600,
            margin: "20px 0 6px",
            lineHeight: 1.4,
          },
          "& .lcrk-editor-content h3": {
            fontSize: "18px",
            fontWeight: 600,
            margin: "16px 0 4px",
            lineHeight: 1.5,
          },
          /* 段落 */
          "& .lcrk-editor-content p": {
            margin: "4px 0",
          },
          /* 列表 */
          "& .lcrk-editor-content ul, & .lcrk-editor-content ol": {
            paddingLeft: "24px",
            margin: "4px 0",
          },
          "& .lcrk-editor-content li": {
            margin: "2px 0",
          },
          /* 引用 */
          "& .lcrk-editor-content blockquote": {
            borderLeft: "3px solid",
            borderColor: "brand.default",
            paddingLeft: "16px",
            margin: "8px 0",
            color: "text.secondary",
            fontStyle: "italic",
          },
          /* 代码块 */
          "& .lcrk-editor-content pre": {
            bg: "#282c34", // Atom One Dark base background
            color: "#abb2bf", // Default text color
            borderRadius: "md",
            margin: "16px 0",
            overflowX: "auto",
            fontFamily: "'Fira Code', 'JetBrains Mono', monospace",
            fontSize: "14px",
            lineHeight: 1.5,
            position: "relative",
          },
          "& .lcrk-editor-content pre code": {
            bg: "transparent",
            padding: 0,
            color: "inherit",
            fontFamily: "inherit",
          },
          /* highlight.js token styles (Atom One Dark theme snippet) */
          "& .lcrk-editor-content pre .hljs-keyword, & .lcrk-editor-content pre .hljs-operator, & .lcrk-editor-content pre .hljs-pattern-match": { color: "#c678dd" },
          "& .lcrk-editor-content pre .hljs-function, & .lcrk-editor-content pre .hljs-pattern-match .hljs-constructor": { color: "#61afef" },
          "& .lcrk-editor-content pre .hljs-function .hljs-keyword": { color: "#c678dd" },
          "& .lcrk-editor-content pre .hljs-class .hljs-title": { color: "#e5c07b" },
          "& .lcrk-editor-content pre .hljs-string, & .lcrk-editor-content pre .hljs-meta .hljs-string, & .lcrk-editor-content pre .hljs-attr, & .lcrk-editor-content pre .hljs-attribute, & .lcrk-editor-content pre .hljs-built_in, & .lcrk-editor-content pre .hljs-builtin-name, & .lcrk-editor-content pre .hljs-addition, & .lcrk-editor-content pre .hljs-symbol, & .lcrk-editor-content pre .hljs-bullet, & .lcrk-editor-content pre .hljs-params, & .lcrk-editor-content pre .hljs-template-variable, & .lcrk-editor-content pre .hljs-variable": { color: "#98c379" },
          "& .lcrk-editor-content pre .hljs-comment, & .lcrk-editor-content pre .hljs-quote, & .lcrk-editor-content pre .hljs-deletion": { color: "#5c6370", fontStyle: "italic" },
          "& .lcrk-editor-content pre .hljs-meta, & .lcrk-editor-content pre .hljs-meta .hljs-keyword": { color: "#e5c07b" },
          "& .lcrk-editor-content pre .hljs-number": { color: "#d19a66" },

          "& .lcrk-editor-content code": {
            bg: "bg.muted",
            borderRadius: "sm",
            padding: "2px 6px",
            fontSize: "13px",
            fontFamily: "mono",
          },
          /* 表格 */
          "& .lcrk-editor-content table": {
            borderCollapse: "collapse",
            tableLayout: "fixed",
            width: "100%",
            margin: "12px 0",
            overflow: "hidden",
            border: "1px solid",
            borderColor: "border.default",
          },
          "& .lcrk-editor-content td, & .lcrk-editor-content th": {
            minWidth: "1em",
            border: "1px solid",
            borderColor: "border.default",
            padding: "6px 8px",
            verticalAlign: "top",
            boxSizing: "border-box",
            position: "relative",
          },
          "& .lcrk-editor-content th": {
            fontWeight: "bold",
            textAlign: "left",
            bg: "bg.muted",
          },
          "& .lcrk-editor-content .selectedCell:after": {
            zIndex: 2,
            position: "absolute",
            content: '""',
            left: 0,
            right: 0,
            top: 0,
            bottom: 0,
            background: "rgba(200, 200, 255, 0.4)",
            pointerEvents: "none",
          },
          "& .lcrk-editor-content .column-resize-handle": {
            position: "absolute",
            right: "-2px",
            top: 0,
            bottom: "-2px",
            width: "4px",
            backgroundColor: "brand.300",
            pointerEvents: "none",
          },
          /* 分隔线 */
          "& .lcrk-editor-content hr": {
            border: "none",
            borderTop: "1px solid",
            borderColor: "border.default",
            margin: "16px 0",
          },
          /* 链接 */
          "& .lcrk-editor-content a": {
            color: "brand.default",
            textDecoration: "underline",
            textDecorationColor: "transparent",
            transition: "all 0.2s",
            _hover: {
              textDecorationColor: "brand.default",
            },
          },
          /* 对齐 */
          "& .lcrk-editor-content [style*='text-align: left']": {
            textAlign: "left",
          },
          "& .lcrk-editor-content [style*='text-align: center']": {
            textAlign: "center",
          },
          "& .lcrk-editor-content [style*='text-align: right']": {
            textAlign: "right",
          },
          "& .lcrk-editor-content [style*='text-align: justify']": {
            textAlign: "justify",
          },
          /* 协作光标 */
          "& .collaboration-cursor__caret": {
            borderLeft: "1px solid #0d0d0d",
            borderRight: "1px solid #0d0d0d",
            marginLeft: "-1px",
            marginRight: "-1px",
            pointerEvents: "none",
            position: "relative",
            wordBreak: "normal",
          },
          "& .collaboration-cursor__label": {
            borderRadius: "3px 3px 3px 0",
            color: "#fff",
            fontSize: "12px",
            fontStyle: "normal",
            fontWeight: 600,
            left: "-1px",
            lineHeight: "normal",
            padding: "1px 6px",
            position: "absolute",
            top: "-18px",
            userSelect: "none",
            whiteSpace: "nowrap",
          },
          /* Drag Handle Margin */
          "& .lcrk-editor-content .prose-mirror-drag-handle": {
            marginLeft: "-24px",
          },
          /* Task List */
          "& .lcrk-editor-content ul[data-type='taskList']": {
            listStyle: "none",
            padding: 0,
            margin: "0.5rem 0",
          },
          "& .lcrk-editor-content ul[data-type='taskList'] li[data-type='taskItem']": {
            display: "flex",
            alignItems: "flex-start",
            margin: "0.2rem 0",
          },
          "& .lcrk-editor-content ul[data-type='taskList'] li[data-type='taskItem'] > label": {
            marginRight: "0.5rem",
            userSelect: "none",
            cursor: "pointer",
            paddingTop: "0.2rem",
          },
          "& .lcrk-editor-content ul[data-type='taskList'] li[data-type='taskItem'] > div": {
            flex: 1,
            minWidth: 0,
          },
          "& .lcrk-editor-content ul[data-type='taskList'] li[data-type='taskItem'][data-checked='true'] > div": {
            color: "text.muted",
            textDecoration: "line-through",
          }
        })}
      />
    </div>
  );
}
