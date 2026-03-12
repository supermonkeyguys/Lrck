import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

@Schema({ timestamps: true })
export class Directory extends Document {
  @Prop({ required: true })
  name: string;

  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  ownerId: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'Directory', default: null })
  parentId: Types.ObjectId | null;

  @Prop({ default: 0 })
  sortOrder: number;
}

export const DirectorySchema = SchemaFactory.createForClass(Directory);
