import { Editor } from "@tiptap/react";
import { BubbleMenu } from "@tiptap/react/menus";
import { css } from "styled-system/css";
import { Bold, Italic, Strikethrough, Highlighter, Code, Link as LinkIcon } from "lucide-react";
import { useState } from "react";

interface EditorBubbleMenuProps {
  editor: Editor | null;
}

export function EditorBubbleMenu({ editor }: EditorBubbleMenuProps) {
  const [isLinkInputOpen, setIsLinkInputOpen] = useState(false);

  if (!editor) {
    return null;
  }

  const formatButtonCss = css({
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "6px",
    borderRadius: "sm",
    border: "none",
    bg: "transparent",
    color: "text.primary",
    cursor: "pointer",
    transition: "all 0.1s",
    _hover: { bg: "bg.muted" },
    _disabled: { opacity: 0.5, cursor: "not-allowed" },
  });

  const activeFormatButtonCss = css({
    bg: "bg.muted",
    color: "brand.default",
  });

  return (
    <BubbleMenu
      editor={editor}
      className={css({
        display: "flex",
        alignItems: "center",
        gap: "2px",
        padding: "4px",
        bg: "bg.surface",
        borderRadius: "md",
        boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
        border: "1px solid",
        borderColor: "border.default",
        zIndex: 50,
      })}
    >
      <button
        onClick={() => editor.chain().focus().toggleBold().run()}
        className={`${formatButtonCss} ${editor.isActive("bold") ? activeFormatButtonCss : ""}`}
        title="加粗"
      >
        <Bold size={16} />
      </button>
      <button
        onClick={() => editor.chain().focus().toggleItalic().run()}
        className={`${formatButtonCss} ${editor.isActive("italic") ? activeFormatButtonCss : ""}`}
        title="斜体"
      >
        <Italic size={16} />
      </button>
      <button
        onClick={() => editor.chain().focus().toggleStrike().run()}
        className={`${formatButtonCss} ${editor.isActive("strike") ? activeFormatButtonCss : ""}`}
        title="删除线"
      >
        <Strikethrough size={16} />
      </button>
      <button
        onClick={() => editor.chain().focus().toggleHighlight().run()}
        className={`${formatButtonCss} ${editor.isActive("highlight") ? activeFormatButtonCss : ""}`}
        title="高亮"
      >
        <Highlighter size={16} />
      </button>
      <button
        onClick={() => editor.chain().focus().toggleCode().run()}
        className={`${formatButtonCss} ${editor.isActive("code") ? activeFormatButtonCss : ""}`}
        title="行内代码"
      >
        <Code size={16} />
      </button>

      {/* 竖线分隔 */}
      <div className={css({ width: "1px", height: "16px", bg: "border.default", margin: "0 4px" })} />

      <div className={css({ position: "relative" })}>
        <button
          onClick={() => setIsLinkInputOpen(!isLinkInputOpen)}
          className={`${formatButtonCss} ${editor.isActive("link") ? activeFormatButtonCss : ""}`}
          title="链接"
        >
          <LinkIcon size={16} />
        </button>

        {isLinkInputOpen && (
          <div
            className={css({
              position: "absolute",
              top: "100%",
              left: "50%",
              transform: "translateX(-50%)",
              marginTop: "8px",
              bg: "bg.surface",
              padding: "8px",
              borderRadius: "md",
              boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
              border: "1px solid",
              borderColor: "border.default",
              display: "flex",
              gap: "4px",
              zIndex: 60,
            })}
          >
            <input
              type="url"
              placeholder="输入链接地址..."
              autoFocus
              className={css({
                padding: "6px 10px",
                fontSize: "13px",
                border: "1px solid",
                borderColor: "border.default",
                borderRadius: "sm",
                outline: "none",
                width: "200px",
                _focus: { borderColor: "brand.default" },
              })}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  const url = e.currentTarget.value;
                  if (url) {
                    editor.chain().focus().extendMarkRange("link").setLink({ href: url }).run();
                  } else {
                    editor.chain().focus().extendMarkRange("link").unsetLink().run();
                  }
                  setIsLinkInputOpen(false);
                } else if (e.key === "Escape") {
                  setIsLinkInputOpen(false);
                }
              }}
            />
          </div>
        )}
      </div>
    </BubbleMenu>
  );
}
