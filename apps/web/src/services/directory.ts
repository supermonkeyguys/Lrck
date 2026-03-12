import request from "@/lib/request";

export interface DirectoryMeta {
  _id: string;
  name: string;
  ownerId: string;
  parentId: string | null;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
}

export const directoryService = {
  /** 获取当前用户所有的目录 */
  getDirectories: async (): Promise<DirectoryMeta[]> => {
    return request.get("/directories");
  },

  /** 创建目录 */
  createDirectory: async (name: string, parentId?: string): Promise<DirectoryMeta> => {
    return request.post("/directories", { name, parentId });
  },

  /** 更新目录（重命名/移动/排序） */
  updateDirectory: async (
    id: string,
    data: Partial<{ name: string; parentId: string | null; sortOrder: number }>
  ): Promise<DirectoryMeta> => {
    return request.put(`/directories/${id}`, data);
  },

  /** 删除目录 */
  deleteDirectory: async (id: string): Promise<any> => {
    return request.delete(`/directories/${id}`);
  },
};
