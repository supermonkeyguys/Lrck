import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { css } from "styled-system/css";
import { useRequest } from "ahooks";
import { useCollabEditor } from "@/hooks/useCollabEditor";
import { useCollabStore } from "@/stores";
import { documentService } from "@/services/document";
import TipTapEditor from "@/components/editor/TipTapEditor";
import EditorToolbar from "@/components/editor/EditorToolbar";
import OutlinePanel from "@/components/editor/OutlinePanel";
import PageHeader from "@/components/editor/PageHeader";
import { useEditorOutline } from "@/hooks/useEditorOutline";
import { Wifi, WifiOff, Save } from "lucide-react";

export default function EditorPage() {
  const { docId } = useParams<{ docId: string }>();

  const [title, setTitle] = useState("无标题文档");
  const [coverImage, setCoverImage] = useState<string | null>(null);
  const [icon, setIcon] = useState<string | null>(null);
  const [isEditingTitle, setIsEditingTitle] = useState(false);

  // 获取文档详情（为了拿到真实的 title, cover, icon）
  const { data: docMeta } = useRequest(() => documentService.getDocument(docId!), {
    ready: !!docId,
    refreshDeps: [docId],
    onSuccess: (res) => {
      setTitle(res.title || "无标题文档");
      setCoverImage(res.coverImage || null);
      setIcon(res.icon || null);
    },
  });

  // 提交更新
  const { run: updateMeta } = useRequest(
    async (payload: { title?: string; coverImage?: string | null; icon?: string | null }) => {
      if (!docId) return;
      return documentService.updateDocument(docId, payload);
    },
    { manual: true }
  );

  const handleTitleBlur = () => {
    setIsEditingTitle(false);
    if (!title.trim()) {
      setTitle("无标题文档");
      updateMeta({ title: "无标题文档" });
    } else if (title !== docMeta?.title) {
      updateMeta({ title });
    }
  };

  const handleTitleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      (e.target as HTMLInputElement).blur();
    }
  };

  const handleCoverChange = (url: string | null) => {
    setCoverImage(url);
    updateMeta({ coverImage: url });
  };

  const handleIconChange = (emoji: string | null) => {
    setIcon(emoji);
    updateMeta({ icon: emoji });
  };

  if (!docId) return null;

  return (
    <div
      className={css({
        display: "flex",
        flexDirection: "column",
        height: "100vh",
      })}
    >
      <DocumentContent
        key={docId}
        docId={docId}
        title={title}
        coverImage={coverImage}
        icon={icon}
        isEditingTitle={isEditingTitle}
        setTitle={setTitle}
        setIsEditingTitle={setIsEditingTitle}
        handleTitleBlur={handleTitleBlur}
        handleTitleKeyDown={handleTitleKeyDown}
        handleCoverChange={handleCoverChange}
        handleIconChange={handleIconChange}
      />
    </div>
  );
}

interface DocumentContentProps {
  docId: string;
  title: string;
  coverImage: string | null;
  icon: string | null;
  isEditingTitle: boolean;
  setTitle: (t: string) => void;
  setIsEditingTitle: (b: boolean) => void;
  handleTitleBlur: () => void;
  handleTitleKeyDown: (e: React.KeyboardEvent) => void;
  handleCoverChange: (url: string | null) => void;
  handleIconChange: (emoji: string | null) => void;
}

function DocumentContent({
  docId,
  title,
  coverImage,
  icon,
  isEditingTitle,
  setTitle,
  setIsEditingTitle,
  handleTitleBlur,
  handleTitleKeyDown,
  handleCoverChange,
  handleIconChange,
}: DocumentContentProps) {
  const connected = useCollabStore((s) => s.connected);
  const [updateCount, setUpdateCount] = useState(0);

  const { editor, synced, saving } = useCollabEditor({
    docId: docId || "untitled",
  });

  // Re-generate outline whenever editor emits an update
  useEffect(() => {
    if (!editor) return;
    const handler = () => setUpdateCount((c) => c + 1);
    editor.on("update", handler);
    return () => {
      editor.off("update", handler);
    };
  }, [editor]);

  const outline = useEditorOutline(editor, updateCount);

  return (
    <>
      {/* Editor header — toolbar + status */}
      <header
        className={css({
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "4px 16px",
          borderBottom: "1px solid",
          borderColor: "border.default",
          bg: "bg.surface",
        })}
      >
        <div className={css({ display: "flex", alignItems: "center", gap: "16px", flex: 1 })}>
          {/* Document Title Input */}
          <div
            className={css({
              display: "flex",
              alignItems: "center",
              minWidth: "150px",
              maxWidth: "300px",
            })}
          >
            {isEditingTitle ? (
              <input
                autoFocus
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                onBlur={handleTitleBlur}
                onKeyDown={handleTitleKeyDown}
                className={css({
                  fontSize: "14px",
                  fontWeight: 600,
                  color: "text.primary",
                  padding: "4px 8px",
                  border: "1px solid",
                  borderColor: "brand.default",
                  borderRadius: "sm",
                  outline: "none",
                  width: "100%",
                  bg: "bg.canvas",
                })}
              />
            ) : (
              <div
                onClick={() => setIsEditingTitle(true)}
                className={css({
                  fontSize: "14px",
                  fontWeight: 600,
                  color: "text.primary",
                  padding: "5px 9px",
                  borderRadius: "sm",
                  cursor: "text",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                  border: "1px solid transparent",
                  _hover: {
                    bg: "bg.muted",
                    borderColor: "border.default",
                  },
                })}
                title="点击修改标题"
              >
                {title}
              </div>
            )}
          </div>

          <div className={css({ width: "1px", height: "16px", bg: "border.default" })} />

          {/* Left: Toolbar */}
          <EditorToolbar editor={editor} />
        </div>

        {/* Right: Connection status */}
        <div
          className={css({
            display: "flex",
            alignItems: "center",
            gap: "6px",
            fontSize: "12px",
            color: connected ? "success" : "text.muted",
            flexShrink: 0,
            marginLeft: "16px",
          })}
        >
          {connected ? <Wifi size={14} /> : <WifiOff size={14} />}
          <span>{connected ? "在线" : "离线"}</span>
          {saving && (
            <span
              className={css({
                color: "brand.default",
                marginLeft: "4px",
                display: "flex",
                alignItems: "center",
                gap: "4px",
              })}
            >
              <Save size={12} /> 保存中...
            </span>
          )}
          {!synced && connected && (
            <span className={css({ color: "warning", marginLeft: "4px" })}>同步中...</span>
          )}
        </div>
      </header>

      {/* Main layout wrapper: Editor + Outline */}
      <div
        className={css({
          display: "flex",
          flex: 1,
          overflow: "hidden",
        })}
      >
        <div
          className={css({
            flex: 1,
            overflowY: "auto",
            display: "flex",
            flexDirection: "column",
          })}
        >
          <PageHeader
            coverImage={coverImage}
            icon={icon}
            onCoverChange={handleCoverChange}
            onIconChange={handleIconChange}
          />
          <TipTapEditor editor={editor} />
        </div>

        {/* Outline sidebar */}
        <div
          className={css({
            width: "240px",
            borderLeft: "1px solid",
            borderColor: "border.default",
            bg: "bg.surface",
            flexShrink: 0,
            display: "flex",
            flexDirection: "column",
          })}
        >
          <OutlinePanel outline={outline} editor={editor} />
        </div>
      </div>
    </>
  );
}
