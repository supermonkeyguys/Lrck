import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Doc } from './schemas/doc.schema';

@Injectable()
export class DocumentService {
  constructor(@InjectModel(Doc.name) private docModel: Model<Doc>) {}

  async create(ownerId: string, title: string, directoryId?: string) {
    return this.docModel.create({
      title,
      ownerId,
      directoryId: directoryId || null,
    });
  }

  async findByOwner(ownerId: string) {
    return this.docModel
      .find({ ownerId, isDeleted: false })
      .select('-yjsState')
      .sort({ updatedAt: -1 });
  }

  async findById(id: string) {
    return this.docModel.findById(id);
  }

  async update(id: string, data: Partial<{ title: string; directoryId: string; content: string; coverImage: string; icon: string }>) {
    return this.docModel.findByIdAndUpdate(id, data, { returnDocument: 'after' }).select('-yjsState');
  }

  async softDelete(id: string) {
    return this.docModel.findByIdAndUpdate(id, { isDeleted: true });
  }

  async search(ownerId: string, keyword: string) {
    return this.docModel
      .find({
        ownerId,
        isDeleted: false,
        $text: { $search: keyword },
      })
      .select('-yjsState')
      .limit(20);
  }

  /** 保存 Yjs 二进制快照 */
  async saveYjsState(id: string, state: Buffer) {
    return this.docModel.findByIdAndUpdate(id, { yjsState: state });
  }
}
