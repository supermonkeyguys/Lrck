import request from "@/lib/request";

export interface DocumentMeta {
  _id: string;
  title: string;
  ownerId: string;
  directoryId: string | null;
  coverImage?: string | null;
  icon?: string | null;
  createdAt: string;
  updatedAt: string;
}

export const documentService = {
  /** 获取当前用户的所有文档 */
  getDocuments: async (): Promise<DocumentMeta[]> => {
    return request.get("/documents");
  },

  /** 创建新文档 */
  createDocument: async (title: string = "无标题文档", directoryId?: string): Promise<DocumentMeta> => {
    return request.post("/documents", { title, directoryId });
  },

  /** 获取单篇文档的基础信息 */
  getDocument: async (id: string): Promise<DocumentMeta> => {
    return request.get(`/documents/${id}`);
  },

  /** 重命名、移动、保存正文、封面、图标 */
  updateDocument: async (
    id: string,
    data: Partial<{ title: string; directoryId: string; content: string; coverImage: string | null; icon: string | null }>
  ): Promise<DocumentMeta> => {
    return request.put(`/documents/${id}`, data);
  },

  /** 删除文档（软删除） */
  deleteDocument: async (id: string): Promise<any> => {
    return request.delete(`/documents/${id}`);
  },
};
