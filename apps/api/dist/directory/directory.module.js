"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DirectoryModule = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const directory_schema_1 = require("./schemas/directory.schema");
const directory_service_1 = require("./directory.service");
const directory_controller_1 = require("./directory.controller");
let DirectoryModule = class DirectoryModule {
};
exports.DirectoryModule = DirectoryModule;
exports.DirectoryModule = DirectoryModule = __decorate([
    (0, common_1.Module)({
        imports: [
            mongoose_1.MongooseModule.forFeature([
                { name: directory_schema_1.Directory.name, schema: directory_schema_1.DirectorySchema },
            ]),
        ],
        controllers: [directory_controller_1.DirectoryController],
        providers: [directory_service_1.DirectoryService],
        exports: [directory_service_1.DirectoryService],
    })
], DirectoryModule);
//# sourceMappingURL=directory.module.js.map