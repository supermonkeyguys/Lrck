import { Model } from 'mongoose';
import { Doc } from './schemas/doc.schema';
export declare class DocumentService {
    private docModel;
    constructor(docModel: Model<Doc>);
    create(ownerId: string, title: string, directoryId?: string): Promise<import("mongoose").Document<unknown, {}, Doc, {}, import("mongoose").DefaultSchemaOptions> & Doc & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    findByOwner(ownerId: string): Promise<(import("mongoose").Document<unknown, {}, Doc, {}, import("mongoose").DefaultSchemaOptions> & Doc & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    })[]>;
    findById(id: string): Promise<(import("mongoose").Document<unknown, {}, Doc, {}, import("mongoose").DefaultSchemaOptions> & Doc & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }) | null>;
    update(id: string, data: Partial<{
        title: string;
        directoryId: string;
        content: string;
        coverImage: string;
        icon: string;
    }>): Promise<(import("mongoose").Document<unknown, {}, Doc, {}, import("mongoose").DefaultSchemaOptions> & Doc & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }) | null>;
    softDelete(id: string): Promise<(import("mongoose").Document<unknown, {}, Doc, {}, import("mongoose").DefaultSchemaOptions> & Doc & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }) | null>;
    search(ownerId: string, keyword: string): Promise<(import("mongoose").Document<unknown, {}, Doc, {}, import("mongoose").DefaultSchemaOptions> & Doc & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    })[]>;
    saveYjsState(id: string, state: Buffer): Promise<(import("mongoose").Document<unknown, {}, Doc, {}, import("mongoose").DefaultSchemaOptions> & Doc & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }) | null>;
}
