import { useState, useRef, useEffect } from "react";
import { css } from "styled-system/css";
import { ChevronRight, ChevronDown, Folder, FileText, Plus, Trash2, Edit2, FolderPlus } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import type { TreeDataNode } from "@/hooks/useDocumentTree";
import { documentService } from "@/services/document";
import { directoryService } from "@/services/directory";
import {
  DndContext,
  useDraggable,
  useDroppable,
  pointerWithin,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import type { DragEndEvent } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";

interface TreeNodeProps {
  node: TreeDataNode;
  level: number;
  onRefresh: () => void;
}

function TreeNode({ node, level, onRefresh }: TreeNodeProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const [expanded, setExpanded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(node.title);

  const isDoc = node.type === "doc";
  const isSelected = isDoc && location.pathname === `/doc/${node.id}`;

  const inputRef = useRef<HTMLInputElement>(null);

  // --- DnD Hooks ---
  // Any node can be dragged
  const { attributes, listeners, setNodeRef: setDraggableRef, transform, isDragging } = useDraggable({
    id: node.id,
    data: { type: node.type, id: node.id },
  });

  // Only folders can be dropped into
  const { setNodeRef: setDroppableRef, isOver } = useDroppable({
    id: node.id,
    data: { type: node.type, id: node.id },
    disabled: isDoc,
  });

  const setMergedRef = (element: HTMLElement | null) => {
    setDraggableRef(element);
    if (!isDoc) {
      setDroppableRef(element);
    }
  };
  // -----------------

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing]);

  const handleToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!isDoc) {
      setExpanded(!expanded);
    }
  };

  const handleSelect = () => {
    if (isDoc) {
      navigate(`/doc/${node.id}`);
    } else {
      setExpanded(!expanded);
    }
  };

  const handleRenameSubmit = async () => {
    if (!editTitle.trim() || editTitle === node.title) {
      setIsEditing(false);
      setEditTitle(node.title);
      return;
    }

    try {
      if (isDoc) {
        await documentService.updateDocument(node.id, { title: editTitle });
      } else {
        await directoryService.updateDirectory(node.id, { name: editTitle });
      }
      onRefresh();
    } catch (error) {
      console.error("重命名失败:", error);
    } finally {
      setIsEditing(false);
    }
  };

  const handleDelete = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!window.confirm(`确定要删除 ${isDoc ? "文档" : "文件夹"} "${node.title}" 吗？`)) return;

    try {
      if (isDoc) {
        await documentService.deleteDocument(node.id);
        if (isSelected) navigate("/home");
      } else {
        await directoryService.deleteDirectory(node.id);
      }
      onRefresh();
    } catch (error) {
      console.error("删除失败:", error);
    }
  };

  const handleCreateDoc = async (e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      const newDoc = await documentService.createDocument("无标题文档", node.id);
      setExpanded(true);
      onRefresh();
      navigate(`/doc/${newDoc._id}`);
    } catch (error) {
      console.error("创建文档失败:", error);
    }
  };

  const handleCreateDir = async (e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      await directoryService.createDirectory("新建文件夹", node.id);
      setExpanded(true);
      onRefresh();
    } catch (error) {
      console.error("创建文件夹失败:", error);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleRenameSubmit();
    } else if (e.key === "Escape") {
      setIsEditing(false);
      setEditTitle(node.title);
    }
  };

  return (
    <div ref={setMergedRef} style={{ transform: CSS.Translate.toString(transform) }}>
      <div
        onClick={handleSelect}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        {...attributes}
        {...listeners}
        className={css({
          display: "flex",
          alignItems: "center",
          gap: "6px",
          padding: "6px 8px 6px 0",
          borderRadius: "md",
          cursor: "pointer",
          fontSize: "14px",
          color: isSelected ? "brand.default" : "text.secondary",
          bg: isSelected ? "bg.muted" : (isOver ? "bg.subtle" : "transparent"),
          border: isOver ? "1px dashed" : "1px solid transparent",
          borderColor: isOver ? "brand.default" : "transparent",
          opacity: isDragging ? 0.5 : 1,
          transition: "all 0.15s",
          userSelect: "none",
          position: "relative",
          zIndex: isDragging ? 10 : 1,
          _hover: {
            bg: "bg.muted",
            color: "text.primary",
          },
        })}
        style={{ paddingLeft: `${level * 16 + 8}px` }}
      >
        {/* Expand/Collapse Icon */}
        <div
          onClick={handleToggle}
          onPointerDown={(e) => e.stopPropagation()}
          className={css({
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: "16px",
            height: "16px",
            color: "text.muted",
            visibility: isDoc ? "hidden" : "visible",
            _hover: { color: "text.primary" },
          })}
        >
          {expanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
        </div>

        {/* Node Icon */}
        <div className={css({ color: isDoc ? "brand.400" : "text.muted", display: "flex", alignItems: "center" })}>
          {isDoc ? <FileText size={16} /> : <Folder size={16} />}
        </div>

        {/* Title / Input */}
        {isEditing ? (
          <input
            ref={inputRef}
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            onBlur={handleRenameSubmit}
            onKeyDown={handleKeyDown}
            onClick={(e) => e.stopPropagation()}
            onPointerDown={(e) => e.stopPropagation()}
            className={css({
              flex: 1,
              fontSize: "14px",
              padding: "2px 4px",
              margin: "-2px -4px",
              border: "1px solid",
              borderColor: "brand.default",
              borderRadius: "sm",
              outline: "none",
              color: "text.primary",
              bg: "bg.canvas",
            })}
          />
        ) : (
          <span
            className={css({
              flex: 1,
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            })}
          >
            {node.title || (isDoc ? "无标题文档" : "未命名文件夹")}
          </span>
        )}

        {/* Hover Actions */}
        {!isEditing && isHovered && (
          <div
            onPointerDown={(e) => e.stopPropagation()}
            className={css({
              display: "flex",
              alignItems: "center",
              gap: "4px",
              color: "text.muted",
            })}
          >
            {!isDoc && (
              <>
                <button
                  onClick={handleCreateDoc}
                  title="新建文档"
                  className={css({ padding: "4px", bg: "transparent", border: "none", cursor: "pointer", color: "inherit", _hover: { color: "brand.default" } })}
                >
                  <Plus size={14} />
                </button>
                <button
                  onClick={handleCreateDir}
                  title="新建文件夹"
                  className={css({ padding: "4px", bg: "transparent", border: "none", cursor: "pointer", color: "inherit", _hover: { color: "brand.default" } })}
                >
                  <FolderPlus size={14} />
                </button>
              </>
            )}
            <button
              onClick={(e) => { e.stopPropagation(); setIsEditing(true); }}
              title="重命名"
              className={css({ padding: "4px", bg: "transparent", border: "none", cursor: "pointer", color: "inherit", _hover: { color: "text.primary" } })}
            >
              <Edit2 size={14} />
            </button>
            <button
              onClick={handleDelete}
              title="删除"
              className={css({ padding: "4px", bg: "transparent", border: "none", cursor: "pointer", color: "inherit", _hover: { color: "danger" } })}
            >
              <Trash2 size={14} />
            </button>
          </div>
        )}
      </div>

      {/* Recursive Children */}
      {expanded && node.children && node.children.length > 0 && (
        <div className={css({ display: "flex", flexDirection: "column" })}>
          {node.children.map((child) => (
            <TreeNode key={child.id} node={child} level={level + 1} onRefresh={onRefresh} />
          ))}
        </div>
      )}
    </div>
  );
}

interface DirectoryTreeProps {
  treeData: TreeDataNode[];
  loading: boolean;
  onRefresh: () => void;
}

export default function DirectoryTree({ treeData, loading, onRefresh }: DirectoryTreeProps) {
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5, // Requires 5px movement before dragging starts
      },
    })
  );

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event;

    if (!over || active.id === over.id) return;

    const activeType = active.data.current?.type;
    const activeId = active.id as string;
    const overId = over.id as string;

    try {
      if (activeType === "doc") {
        await documentService.updateDocument(activeId, { directoryId: overId });
      } else if (activeType === "dir") {
        await directoryService.updateDirectory(activeId, { parentId: overId });
      }
      onRefresh();
    } catch (error) {
      console.error("拖拽移动失败:", error);
    }
  };

  if (loading && (!treeData || treeData.length === 0)) {
    return (
      <div className={css({ padding: "16px", color: "text.muted", fontSize: "13px" })}>
        加载中...
      </div>
    );
  }

  if (!treeData || treeData.length === 0) {
    return (
      <div className={css({ padding: "16px", color: "text.muted", fontSize: "13px" })}>
        空空如也
      </div>
    );
  }

  return (
    <DndContext 
      sensors={sensors}
      collisionDetection={pointerWithin}
      onDragEnd={handleDragEnd}
    >
      <div className={css({ display: "flex", flexDirection: "column", padding: "0 8px" })}>
        {treeData.map((node) => (
          <TreeNode key={node.id} node={node} level={0} onRefresh={onRefresh} />
        ))}
        {/* Root Level Drop Area (to move items out of folders) */}
        <RootDroppable />
      </div>
    </DndContext>
  );
}

function RootDroppable() {
  const { setNodeRef, isOver } = useDroppable({
    id: "root",
    data: { type: "dir", id: null }, 
  });

  return (
    <div
      ref={setNodeRef}
      className={css({
        padding: "16px",
        marginTop: "8px",
        borderRadius: "md",
        border: "1px dashed",
        borderColor: isOver ? "brand.default" : "border.default",
        color: isOver ? "brand.default" : "text.muted",
        textAlign: "center",
        fontSize: "12px",
        transition: "all 0.2s",
        bg: isOver ? "bg.subtle" : "transparent"
      })}
    >
      拖动到此处以移至根目录
    </div>
  );
}
