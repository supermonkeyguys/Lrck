import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Directory } from './schemas/directory.schema';

@Injectable()
export class DirectoryService {
  constructor(
    @InjectModel(Directory.name) private dirModel: Model<Directory>,
  ) {}

  async create(ownerId: string, name: string, parentId?: string) {
    return this.dirModel.create({
      name,
      ownerId,
      parentId: parentId || null,
    });
  }

  async findByOwner(ownerId: string) {
    return this.dirModel.find({ ownerId }).sort({ sortOrder: 1 });
  }

  async update(id: string, data: Partial<{ name: string; parentId: string; sortOrder: number }>) {
    return this.dirModel.findByIdAndUpdate(id, data, { returnDocument: 'after' });
  }

  async remove(id: string) {
    return this.dirModel.findByIdAndDelete(id);
  }
}
