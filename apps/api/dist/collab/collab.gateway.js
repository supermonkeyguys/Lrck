"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CollabGateway = void 0;
const websockets_1 = require("@nestjs/websockets");
const socket_io_1 = require("socket.io");
const common_1 = require("@nestjs/common");
let CollabGateway = class CollabGateway {
    server;
    logger = new common_1.Logger('CollabGateway');
    rooms = new Map();
    handleConnection(client) {
        this.logger.log(`Client connected: ${client.id}`);
    }
    handleDisconnect(client) {
        this.logger.log(`Client disconnected: ${client.id}`);
        this.rooms.forEach((users, docId) => {
            if (users.delete(client.id)) {
                this.server.to(docId).emit('user-change', Array.from(users));
            }
        });
    }
    handleJoin(client, data) {
        client.join(data.docId);
        if (!this.rooms.has(data.docId)) {
            this.rooms.set(data.docId, new Set());
        }
        this.rooms.get(data.docId).add(client.id);
        this.server.to(data.docId).emit('user-change', Array.from(this.rooms.get(data.docId)));
        this.logger.log(`User ${client.id} joined doc ${data.docId}`);
    }
    handleLeave(client, data) {
        client.leave(data.docId);
        const users = this.rooms.get(data.docId);
        if (users) {
            users.delete(client.id);
            this.server.to(data.docId).emit('user-change', Array.from(users));
        }
    }
    handleYjsUpdate(client, data) {
        client.to(data.docId).emit('yjs-update', data.update);
    }
};
exports.CollabGateway = CollabGateway;
__decorate([
    (0, websockets_1.WebSocketServer)(),
    __metadata("design:type", socket_io_1.Server)
], CollabGateway.prototype, "server", void 0);
__decorate([
    (0, websockets_1.SubscribeMessage)('join-document'),
    __param(0, (0, websockets_1.ConnectedSocket)()),
    __param(1, (0, websockets_1.MessageBody)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [socket_io_1.Socket, Object]),
    __metadata("design:returntype", void 0)
], CollabGateway.prototype, "handleJoin", null);
__decorate([
    (0, websockets_1.SubscribeMessage)('leave-document'),
    __param(0, (0, websockets_1.ConnectedSocket)()),
    __param(1, (0, websockets_1.MessageBody)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [socket_io_1.Socket, Object]),
    __metadata("design:returntype", void 0)
], CollabGateway.prototype, "handleLeave", null);
__decorate([
    (0, websockets_1.SubscribeMessage)('yjs-update'),
    __param(0, (0, websockets_1.ConnectedSocket)()),
    __param(1, (0, websockets_1.MessageBody)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [socket_io_1.Socket, Object]),
    __metadata("design:returntype", void 0)
], CollabGateway.prototype, "handleYjsUpdate", null);
exports.CollabGateway = CollabGateway = __decorate([
    (0, websockets_1.WebSocketGateway)({
        cors: { origin: '*' },
        namespace: '/collab',
    })
], CollabGateway);
//# sourceMappingURL=collab.gateway.js.map