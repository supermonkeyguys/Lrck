import { Model } from 'mongoose';
import { Directory } from './schemas/directory.schema';
export declare class DirectoryService {
    private dirModel;
    constructor(dirModel: Model<Directory>);
    create(ownerId: string, name: string, parentId?: string): Promise<import("mongoose").Document<unknown, {}, Directory, {}, import("mongoose").DefaultSchemaOptions> & Directory & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    findByOwner(ownerId: string): Promise<(import("mongoose").Document<unknown, {}, Directory, {}, import("mongoose").DefaultSchemaOptions> & Directory & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    })[]>;
    update(id: string, data: Partial<{
        name: string;
        parentId: string;
        sortOrder: number;
    }>): Promise<(import("mongoose").Document<unknown, {}, Directory, {}, import("mongoose").DefaultSchemaOptions> & Directory & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }) | null>;
    remove(id: string): Promise<(import("mongoose").Document<unknown, {}, Directory, {}, import("mongoose").DefaultSchemaOptions> & Directory & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }) | null>;
}
