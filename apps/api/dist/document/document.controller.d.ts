import { DocumentService } from './document.service';
export declare class DocumentController {
    private readonly documentService;
    constructor(documentService: DocumentService);
    create(req: any, body: {
        title: string;
        directoryId?: string;
    }): Promise<import("mongoose").Document<unknown, {}, import("./schemas/doc.schema").Doc, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/doc.schema").Doc & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    findAll(req: any): Promise<(import("mongoose").Document<unknown, {}, import("./schemas/doc.schema").Doc, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/doc.schema").Doc & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    })[]>;
    search(req: any, keyword: string): Promise<(import("mongoose").Document<unknown, {}, import("./schemas/doc.schema").Doc, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/doc.schema").Doc & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    })[]>;
    findOne(id: string): Promise<(import("mongoose").Document<unknown, {}, import("./schemas/doc.schema").Doc, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/doc.schema").Doc & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }) | null>;
    update(id: string, body: {
        title?: string;
        directoryId?: string;
        content?: string;
        coverImage?: string;
        icon?: string;
    }): Promise<(import("mongoose").Document<unknown, {}, import("./schemas/doc.schema").Doc, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/doc.schema").Doc & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }) | null>;
    remove(id: string): Promise<(import("mongoose").Document<unknown, {}, import("./schemas/doc.schema").Doc, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/doc.schema").Doc & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }) | null>;
}
