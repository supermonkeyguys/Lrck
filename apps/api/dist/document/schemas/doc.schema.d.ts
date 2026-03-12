import { Document as MongoDocument, Types } from 'mongoose';
export declare class Doc extends MongoDocument {
    title: string;
    ownerId: Types.ObjectId;
    directoryId: Types.ObjectId | null;
    coverImage: string | null;
    icon: string | null;
    content: string;
    yjsState: Buffer | null;
    isDeleted: boolean;
}
export declare const DocSchema: import("mongoose").Schema<Doc, import("mongoose").Model<Doc, any, any, any, (MongoDocument<unknown, any, Doc, any, import("mongoose").DefaultSchemaOptions> & Doc & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}) | (MongoDocument<unknown, any, Doc, any, import("mongoose").DefaultSchemaOptions> & Doc & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}), any, Doc>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Doc, MongoDocument<unknown, {}, Doc, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<Doc & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    _id?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId, Doc, MongoDocument<unknown, {}, Doc, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Doc & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    title?: import("mongoose").SchemaDefinitionProperty<string, Doc, MongoDocument<unknown, {}, Doc, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Doc & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    ownerId?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId, Doc, MongoDocument<unknown, {}, Doc, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Doc & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    directoryId?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId | null, Doc, MongoDocument<unknown, {}, Doc, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Doc & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    coverImage?: import("mongoose").SchemaDefinitionProperty<string | null, Doc, MongoDocument<unknown, {}, Doc, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Doc & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    icon?: import("mongoose").SchemaDefinitionProperty<string | null, Doc, MongoDocument<unknown, {}, Doc, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Doc & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    content?: import("mongoose").SchemaDefinitionProperty<string, Doc, MongoDocument<unknown, {}, Doc, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Doc & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    yjsState?: import("mongoose").SchemaDefinitionProperty<Buffer<ArrayBufferLike> | null, Doc, MongoDocument<unknown, {}, Doc, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Doc & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    isDeleted?: import("mongoose").SchemaDefinitionProperty<boolean, Doc, MongoDocument<unknown, {}, Doc, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Doc & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
}, Doc>;
