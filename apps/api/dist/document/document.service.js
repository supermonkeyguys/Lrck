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
exports.DocumentService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const doc_schema_1 = require("./schemas/doc.schema");
let DocumentService = class DocumentService {
    docModel;
    constructor(docModel) {
        this.docModel = docModel;
    }
    async create(ownerId, title, directoryId) {
        return this.docModel.create({
            title,
            ownerId,
            directoryId: directoryId || null,
        });
    }
    async findByOwner(ownerId) {
        return this.docModel
            .find({ ownerId, isDeleted: false })
            .select('-yjsState')
            .sort({ updatedAt: -1 });
    }
    async findById(id) {
        return this.docModel.findById(id);
    }
    async update(id, data) {
        return this.docModel.findByIdAndUpdate(id, data, { returnDocument: 'after' }).select('-yjsState');
    }
    async softDelete(id) {
        return this.docModel.findByIdAndUpdate(id, { isDeleted: true });
    }
    async search(ownerId, keyword) {
        return this.docModel
            .find({
            ownerId,
            isDeleted: false,
            $text: { $search: keyword },
        })
            .select('-yjsState')
            .limit(20);
    }
    async saveYjsState(id, state) {
        return this.docModel.findByIdAndUpdate(id, { yjsState: state });
    }
};
exports.DocumentService = DocumentService;
exports.DocumentService = DocumentService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(doc_schema_1.Doc.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], DocumentService);
//# sourceMappingURL=document.service.js.map