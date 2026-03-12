import { Document, Types } from 'mongoose';
export declare class Directory extends Document {
    name: string;
    ownerId: Types.ObjectId;
    parentId: Types.ObjectId | null;
    sortOrder: number;
}
export declare const DirectorySchema: import("mongoose").Schema<Directory, import("mongoose").Model<Directory, any, any, any, (Document<unknown, any, Directory, any, import("mongoose").DefaultSchemaOptions> & Directory & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}) | (Document<unknown, any, Directory, any, import("mongoose").DefaultSchemaOptions> & Directory & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}), any, Directory>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Directory, Document<unknown, {}, Directory, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<Directory & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    name?: import("mongoose").SchemaDefinitionProperty<string, Directory, Document<unknown, {}, Directory, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Directory & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    _id?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId, Directory, Document<unknown, {}, Directory, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Directory & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    ownerId?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId, Directory, Document<unknown, {}, Directory, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Directory & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    parentId?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId | null, Directory, Document<unknown, {}, Directory, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Directory & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    sortOrder?: import("mongoose").SchemaDefinitionProperty<number, Directory, Document<unknown, {}, Directory, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Directory & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
}, Directory>;
