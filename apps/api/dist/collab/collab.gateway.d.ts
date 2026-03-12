import { OnGatewayConnection, OnGatewayDisconnect } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
export declare class CollabGateway implements OnGatewayConnection, OnGatewayDisconnect {
    server: Server;
    private logger;
    private rooms;
    handleConnection(client: Socket): void;
    handleDisconnect(client: Socket): void;
    handleJoin(client: Socket, data: {
        docId: string;
        user: any;
    }): void;
    handleLeave(client: Socket, data: {
        docId: string;
    }): void;
    handleYjsUpdate(client: Socket, data: {
        docId: string;
        update: ArrayBuffer;
    }): void;
}
