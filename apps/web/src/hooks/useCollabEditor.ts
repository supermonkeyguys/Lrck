import { useEffect, useRef, useState, useCallback } from "react";
import { Editor } from "@tiptap/core";
import StarterKit from "@tiptap/starter-kit";
import Collaboration from "@tiptap/extension-collaboration";
import CollaborationCursor from "@tiptap/extension-collaboration-cursor";
import * as Y from "yjs";
import { HocuspocusProvider } from "@hocuspocus/provider";
import { IndexeddbPersistence } from "y-indexeddb";
import { useCollabStore, useUserStore } from "@/stores";
import { documentService } from "@/services/document";
import Link from "@tiptap/extension-link";
import TextAlign from "@tiptap/extension-text-align";
import Highlight from "@tiptap/extension-highlight";
import Underline from "@tiptap/extension-underline";
import Placeholder from "@tiptap/extension-placeholder";
import Image from "@tiptap/extension-image";
import { Markdown } from "tiptap-markdown";
import CodeBlockLowlight from "@tiptap/extension-code-block-lowlight";
import { common, createLowlight } from "lowlight";
import { Table } from "@tiptap/extension-table";
import { TableRow } from "@tiptap/extension-table-row";
import { TableHeader } from "@tiptap/extension-table-header";
import { TableCell } from "@tiptap/extension-table-cell";
import GlobalDragHandle from "tiptap-extension-global-drag-handle";
import TaskList from "@tiptap/extension-task-list";
import TaskItem from "@tiptap/extension-task-item";
import { uploadImage } from "@/services/upload";
import { SlashCommand } from "@/components/editor/slash-menu/SlashCommand";
import { getSuggestionItems } from "@/components/editor/slash-menu/items";
import { renderItems } from "@/components/editor/slash-menu/renderItems";

const lowlight = createLowlight(common);

/** 随机生成协作用户颜色 */
const COLLAB_COLORS = [
  "#f44336", "#e91e63", "#9c27b0", "#673ab7",
  "#3f51b5", "#2196f3", "#00bcd4", "#009688",
  "#4caf50", "#ff9800", "#ff5722", "#795548",
];
function pickColor(name: string) {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return COLLAB_COLORS[Math.abs(hash) % COLLAB_COLORS.length];
}

/** 内容防抖保存间隔（毫秒） */
const SAVE_DEBOUNCE_MS = 2000;

interface UseCollabEditorOptions {
  docId: string;
  /** websocket 服务地址，默认使用本地 */
  wsUrl?: string;
}

export function useCollabEditor({ docId, wsUrl }: UseCollabEditorOptions) {
  const [editor, setEditor] = useState<Editor | null>(null);
  const [synced, setSynced] = useState(false);
  const [saving, setSaving] = useState(false);
  
  const ydocRef = useRef<Y.Doc | null>(null);
  const wsProviderRef = useRef<HocuspocusProvider | null>(null);
  const idbProviderRef = useRef<IndexeddbPersistence | null>(null);
  const saveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const user = useUserStore((s) => s.user);
  const setConnected = useCollabStore((s) => s.setConnected);

  // 防抖保存
  const debouncedSave = useCallback(
    (text: string) => {
      if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
      saveTimerRef.current = setTimeout(async () => {
        if (!docId || docId === "untitled") return;
        try {
          setSaving(true);
          await documentService.updateDocument(docId, { content: text });
        } catch (err) {
          console.error("自动保存失败:", err);
        } finally {
          setSaving(false);
        }
      }, SAVE_DEBOUNCE_MS);
    },
    [docId],
  );

  useEffect(() => {
    // 1. 初始化 Yjs
    const ydoc = new Y.Doc();
    ydocRef.current = ydoc;

    const idbProvider = new IndexeddbPersistence(`lcrk-doc-${docId}`, ydoc);
    idbProviderRef.current = idbProvider;
    idbProvider.on("synced", () => setSynced(true));

    const serverUrl = wsUrl || `ws://${window.location.hostname}:12345`;
    const wsProvider = new HocuspocusProvider({
      url: serverUrl,
      name: docId,
      document: ydoc,
    });
    wsProviderRef.current = wsProvider;
    // 重要：Alias 为了满足 TipTap 插件寻找 "doc" 属性
    (wsProvider as any).doc = ydoc;

    wsProvider.on("status", (event: { status: string }) => {
      setConnected(event.status === "connected");
    });

    const userName = user?.name || "匿名用户";
    const userColor = pickColor(userName);
    wsProvider.setAwarenessField("user", {
      name: userName,
      color: userColor,
      colorLight: userColor + "40",
    });

    // 2. 创建编辑器
    const editorInstance = new Editor({
      extensions: [
        StarterKit.configure({
          undoRedo: false, // 协作模式下由 Yjs 接管
          codeBlock: false,
        }),
        CodeBlockLowlight.configure({ lowlight }),
        Table.configure({ resizable: true }),
        TableRow,
        TableHeader,
        TableCell,
        Link.configure({
          openOnClick: false,
          autolink: true,
          HTMLAttributes: { class: "lcrk-link" },
        }),
        TextAlign.configure({ types: ["heading", "paragraph"] }),
        Highlight.configure({ multicolor: false }),
        Underline,
        Placeholder.configure({ placeholder: "开始书写你的想法..." }),
        Image.configure({ inline: true, allowBase64: true }),
        Markdown,
        GlobalDragHandle.configure({ dragHandleWidth: 20, scrollTreshold: 100 }),
        SlashCommand.configure({
          suggestion: {
            items: getSuggestionItems,
            render: renderItems,
          },
        }),
        TaskList,
        TaskItem.configure({ nested: true }),
        Collaboration.configure({ document: ydoc }),
        CollaborationCursor.configure({ provider: wsProvider }),
      ],
      editorProps: {
        attributes: { class: "lcrk-editor-content" },
        handlePaste: (view, event) => {
          const items = Array.from(event.clipboardData?.items || []);
          for (const item of items) {
            if (item.type.includes("image")) {
              const file = item.getAsFile();
              if (file) {
                event.preventDefault();
                uploadImage(file).then((url) => {
                  const src = import.meta.env.VITE_API_URL 
                    ? import.meta.env.VITE_API_URL.replace("/api", "") + url 
                    : "http://localhost:3000" + url;
                  const node = view.state.schema.nodes.image.create({ src });
                  view.dispatch(view.state.tr.replaceSelectionWith(node));
                }).catch(err => console.error("Upload failed", err));
                return true;
              }
            }
          }
          return false;
        },
        handleDrop: (view, event, _slice, moved) => {
          if (!moved && event.dataTransfer?.files?.length) {
            const files = Array.from(event.dataTransfer.files);
            const images = files.filter(f => f.type.startsWith("image/"));
            if (images.length > 0) {
              event.preventDefault();
              const coords = view.posAtCoords({ left: event.clientX, top: event.clientY });
              if (!coords) return false;
              images.forEach(f => {
                uploadImage(f).then(url => {
                  const src = import.meta.env.VITE_API_URL 
                    ? import.meta.env.VITE_API_URL.replace("/api", "") + url 
                    : "http://localhost:3000" + url;
                  const node = view.state.schema.nodes.image.create({ src });
                  view.dispatch(view.state.tr.insert(coords.pos, node));
                });
              });
              return true;
            }
          }
          return false;
        }
      },
      onUpdate: ({ editor: e }) => {
        debouncedSave(e.getText());
      },
    });

    setEditor(editorInstance);

    return () => {
      if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
      editorInstance.destroy();
      wsProvider.disconnect();
      wsProvider.destroy();
      idbProvider.destroy();
      ydoc.destroy();
      setEditor(null);
      setConnected(false);
      setSynced(false);
    };
  }, [docId, user, debouncedSave]); // 依赖 docId 和 user。debouncedSave 依赖 docId。

  return {
    editor,
    synced,
    saving,
    ydoc: ydocRef.current,
    wsProvider: wsProviderRef.current,
  };
}

