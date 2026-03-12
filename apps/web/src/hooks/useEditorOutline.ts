import { useEffect, useState } from "react";
import { Editor } from "@tiptap/react";

export interface OutlineItem {
  id: string;
  level: number;
  text: string;
  pos: number;
}

export function useEditorOutline(editor: Editor | null, updateTrigger: number) {
  const [outline, setOutline] = useState<OutlineItem[]>([]);

  useEffect(() => {
    if (!editor || !editor.state) return;
    
    // We compute outline purely from reading the TipTap state on each update.
    // updateTrigger is used to force a re-calc when editor content changes
    const items: OutlineItem[] = [];
    editor.state.doc.descendants((node, pos) => {
      if (node.type.name === "heading") {
        const id = `heading-${pos}`;
        items.push({
          id,
          level: node.attrs.level,
          text: node.textContent,
          pos,
        });
      }
    });
    setOutline(items);
  }, [editor, updateTrigger]);

  return outline;
}
