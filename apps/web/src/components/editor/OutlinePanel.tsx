import { css } from "styled-system/css";
import { type OutlineItem } from "@/hooks/useEditorOutline";
import { type Editor } from "@tiptap/react";

interface OutlinePanelProps {
  outline: OutlineItem[];
  editor: Editor | null;
}

export default function OutlinePanel({ outline, editor }: OutlinePanelProps) {
  if (outline.length === 0) {
    return (
      <div className={css({ padding: "16px", color: "text.muted", fontSize: "14px", textAlign: "center" })}>
        暂无大纲
      </div>
    );
  }

  const handleItemClick = (pos: number) => {
    if (!editor) return;
    editor.chain().focus().setTextSelection(pos).scrollIntoView().run();
  };

  return (
    <div className={css({ padding: "16px 0", flex: 1, overflowY: "auto" })}>
      <div className={css({ padding: "0 16px 12px", fontSize: "14px", fontWeight: 600, color: "text.secondary", borderBottom: "1px solid", borderColor: "border.default" })}>
        大纲
      </div>
      <ul className={css({ listStyle: "none", margin: 0, padding: "8px 0" })}>
        {outline.map((item) => (
          <li
            key={item.id}
            onClick={() => handleItemClick(item.pos)}
            className={css({
              padding: "6px 16px 6px 0",
              fontSize: "13px",
              color: "text.primary",
              cursor: "pointer",
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
              transition: "all 0.1s",
              _hover: {
                bg: "bg.muted",
                color: "brand.default"
              }
            })}
            style={{ paddingLeft: `${16 + (item.level - 1) * 12}px` }}
            title={item.text}
          >
            {item.text}
          </li>
        ))}
      </ul>
    </div>
  );
}
