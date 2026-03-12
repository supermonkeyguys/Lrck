import { create } from "zustand";
import type { CollabUser } from "@lcrk/shared";

interface CollabState {
  /** 当前文档在线协作用户 */
  onlineUsers: CollabUser[];
  /** 当前 Yjs WebSocket 是否连接 */
  connected: boolean;

  setOnlineUsers: (users: CollabUser[]) => void;
  setConnected: (connected: boolean) => void;
  reset: () => void;
}

export const useCollabStore = create<CollabState>()((set) => ({
  onlineUsers: [],
  connected: false,

  setOnlineUsers: (users) => set({ onlineUsers: users }),
  setConnected: (connected) => set({ connected }),
  reset: () => set({ onlineUsers: [], connected: false }),
}));
