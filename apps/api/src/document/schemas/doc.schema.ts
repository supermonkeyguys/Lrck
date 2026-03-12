import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document as MongoDocument, Types } from 'mongoose';

@Schema({ timestamps: true })
export class Doc extends MongoDocument {
  @Prop({ required: true })
  title: string;

  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  ownerId: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'Directory', default: null })
  directoryId: Types.ObjectId | null;

  @Prop({ type: String, default: null })
  coverImage: string | null;

  @Prop({ type: String, default: null })
  icon: string | null;

  /** 纯文本正文快照 — 用于全文检索 + 正文持久化备份 */
  @Prop({ default: '' })
  content: string;

  /** Yjs 二进制数据快照 — 用于持久化文档内容 */
  @Prop({ type: Buffer, default: null })
  yjsState: Buffer | null;

  @Prop({ default: false })
  isDeleted: boolean;
}

export const DocSchema = SchemaFactory.createForClass(Doc);
DocSchema.index({ title: 'text', content: 'text' });
