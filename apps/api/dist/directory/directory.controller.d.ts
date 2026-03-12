import { DirectoryService } from './directory.service';
export declare class DirectoryController {
    private readonly directoryService;
    constructor(directoryService: DirectoryService);
    create(req: any, body: {
        name: string;
        parentId?: string;
    }): Promise<import("mongoose").Document<unknown, {}, import("./schemas/directory.schema").Directory, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/directory.schema").Directory & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    findAll(req: any): Promise<(import("mongoose").Document<unknown, {}, import("./schemas/directory.schema").Directory, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/directory.schema").Directory & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    })[]>;
    update(id: string, body: {
        name?: string;
        parentId?: string;
        sortOrder?: number;
    }): Promise<(import("mongoose").Document<unknown, {}, import("./schemas/directory.schema").Directory, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/directory.schema").Directory & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }) | null>;
    remove(id: string): Promise<(import("mongoose").Document<unknown, {}, import("./schemas/directory.schema").Directory, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/directory.schema").Directory & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }) | null>;
}
