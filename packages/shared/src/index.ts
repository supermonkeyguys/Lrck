// Common User Interface
export interface User {
  id: string;
  name: string;
  avatar?: string;
  email: string;
}

// Common Document Interface
export interface DocumentMeta {
  id: string;
  title: string;
  directoryId: string;
  createdAt: number;
  updatedAt: number;
}

// Collaboration state message type
export interface CollabUser extends User {
  color: string;
  cursor: {
    anchor: number;
    head: number;
  } | null;
}
