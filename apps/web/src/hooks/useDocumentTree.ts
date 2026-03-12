import { useRequest } from "ahooks";
import { directoryService, type DirectoryMeta } from "@/services/directory";
import { documentService, type DocumentMeta } from "@/services/document";

export type TreeNodeType = "doc" | "dir";

export interface TreeDataNode {
  id: string;
  type: TreeNodeType;
  title: string;
  parentId: string | null;
  sortOrder: number;
  children: TreeDataNode[];
  raw?: DirectoryMeta | DocumentMeta;
}

/**
 * 核心 Hook：拉取文档和目录，组装为一颗多级渲染树
 */
export function useDocumentTree() {
  const {
    data: directories = [],
    loading: dirLoading,
    refresh: refreshDirs,
  } = useRequest(directoryService.getDirectories);

  const {
    data: documents = [],
    loading: docLoading,
    refresh: refreshDocs,
  } = useRequest(documentService.getDocuments);

  const loading = dirLoading || docLoading;

  const refreshAction = () => {
    refreshDirs();
    refreshDocs();
  };

  /** 将扁平数据结构组装成树 */
  const getTreeData = (): TreeDataNode[] => {
    const nodeMap = new Map<string, TreeDataNode>();

    // 1. 挂载所有目录节点
    directories.forEach((dir) => {
      nodeMap.set(dir._id, {
        id: dir._id,
        type: "dir",
        title: dir.name,
        parentId: dir.parentId,
        sortOrder: dir.sortOrder,
        children: [],
        raw: dir,
      });
    });

    // 2. 挂载所有文档节点
    documents.forEach((doc) => {
      nodeMap.set(doc._id, {
        id: doc._id,
        type: "doc",
        title: doc.title,
        parentId: doc.directoryId,
        sortOrder: 0, // 文档暂时不需要严谨排序，按 updatedAt 降序即可
        children: [],
        raw: doc,
      });
    });

    const rootNodes: TreeDataNode[] = [];

    // 3. 构建关联关系
    nodeMap.forEach((node) => {
      if (node.parentId && nodeMap.has(node.parentId)) {
        nodeMap.get(node.parentId)!.children.push(node);
      } else {
        rootNodes.push(node);
      }
    });

    // 4. 对同一层级的节点排序：目录在前并且根据 sortOrder 排，文档在后
    const sortNodes = (nodes: TreeDataNode[]) => {
      nodes.sort((a, b) => {
        if (a.type !== b.type) {
           return a.type === "dir" ? -1 : 1;
        }
        if (a.type === "dir" && b.type === "dir") {
           return a.sortOrder - b.sortOrder;
        }
        // doc fallback sort by title or updated date (handled already by endpoint returning recent)
        return 0;
      });
      nodes.forEach((n) => {
        if (n.children.length > 0) {
          sortNodes(n.children);
        }
      });
    };

    sortNodes(rootNodes);

    return rootNodes;
  };

  const treeData = getTreeData();

  return {
    treeData,
    loading,
    refresh: refreshAction,
    rawDocs: documents,
    rawDirs: directories,
  };
}
