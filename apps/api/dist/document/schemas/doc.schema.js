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
Object.defineProperty(exports, "__esModule", { value: true });
exports.DocSchema = exports.Doc = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
let Doc = class Doc extends mongoose_2.Document {
    title;
    ownerId;
    directoryId;
    coverImage;
    icon;
    content;
    yjsState;
    isDeleted;
};
exports.Doc = Doc;
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], Doc.prototype, "title", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'User', required: true }),
    __metadata("design:type", mongoose_2.Types.ObjectId)
], Doc.prototype, "ownerId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'Directory', default: null }),
    __metadata("design:type", Object)
], Doc.prototype, "directoryId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, default: null }),
    __metadata("design:type", Object)
], Doc.prototype, "coverImage", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, default: null }),
    __metadata("design:type", Object)
], Doc.prototype, "icon", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: '' }),
    __metadata("design:type", String)
], Doc.prototype, "content", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Buffer, default: null }),
    __metadata("design:type", Object)
], Doc.prototype, "yjsState", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: false }),
    __metadata("design:type", Boolean)
], Doc.prototype, "isDeleted", void 0);
exports.Doc = Doc = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true })
], Doc);
exports.DocSchema = mongoose_1.SchemaFactory.createForClass(Doc);
exports.DocSchema.index({ title: 'text', content: 'text' });
//# sourceMappingURL=doc.schema.js.map