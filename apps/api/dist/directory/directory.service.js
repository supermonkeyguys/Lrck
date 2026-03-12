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
exports.DirectoryService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const directory_schema_1 = require("./schemas/directory.schema");
let DirectoryService = class DirectoryService {
    dirModel;
    constructor(dirModel) {
        this.dirModel = dirModel;
    }
    async create(ownerId, name, parentId) {
        return this.dirModel.create({
            name,
            ownerId,
            parentId: parentId || null,
        });
    }
    async findByOwner(ownerId) {
        return this.dirModel.find({ ownerId }).sort({ sortOrder: 1 });
    }
    async update(id, data) {
        return this.dirModel.findByIdAndUpdate(id, data, { returnDocument: 'after' });
    }
    async remove(id) {
        return this.dirModel.findByIdAndDelete(id);
    }
};
exports.DirectoryService = DirectoryService;
exports.DirectoryService = DirectoryService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(directory_schema_1.Directory.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], DirectoryService);
//# sourceMappingURL=directory.service.js.map