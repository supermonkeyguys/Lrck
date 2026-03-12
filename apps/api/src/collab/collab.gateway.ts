import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  OnGatewayConnection,
  OnGatewayDisconnect,
  MessageBody,
  ConnectedSocket,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { Logger } from '@nestjs/common';

@WebSocketGateway({
  cors: { origin: '*' },
  namespace: '/collab',
})
export class CollabGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  private logger = new Logger('CollabGateway');

  /** 文档房间 → 在线用户映射 */
  private rooms = new Map<string, Set<string>>();

  handleConnection(client: Socket) {
    this.logger.log(`Client connected: ${client.id}`);
  }

  handleDisconnect(client: Socket) {
    this.logger.log(`Client disconnected: ${client.id}`);
    // 从所有房间移除该用户
    this.rooms.forEach((users, docId) => {
      if (users.delete(client.id)) {
        this.server.to(docId).emit('user-change', Array.from(users));
      }
    });
  }

  @SubscribeMessage('join-document')
  handleJoin(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: { docId: string; user: any },
  ) {
    client.join(data.docId);

    if (!this.rooms.has(data.docId)) {
      this.rooms.set(data.docId, new Set());
    }
    this.rooms.get(data.docId)!.add(client.id);

    // 广播在线用户列表
    this.server.to(data.docId).emit('user-change', Array.from(this.rooms.get(data.docId)!));
    this.logger.log(`User ${client.id} joined doc ${data.docId}`);
  }

  @SubscribeMessage('leave-document')
  handleLeave(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: { docId: string },
  ) {
    client.leave(data.docId);
    const users = this.rooms.get(data.docId);
    if (users) {
      users.delete(client.id);
      this.server.to(data.docId).emit('user-change', Array.from(users));
    }
  }

  /** 转发 Yjs 二进制更新 — 不解析，仅转发，提升性能 */
  @SubscribeMessage('yjs-update')
  handleYjsUpdate(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: { docId: string; update: ArrayBuffer },
  ) {
    client.to(data.docId).emit('yjs-update', data.update);
  }
}
