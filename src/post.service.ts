import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, ObjectId } from 'mongoose';
import { Post } from './post.schema';

@Injectable()
export class PostsService {
    constructor(
        @InjectModel(Post.name)
        private readonly postModel: Model<Post>,
    ) { }

    async create(data) {
        let post = await this.postModel.create(data)
        return { message: 'Post create successfully', status: 201 };
    }

    async findAll() {
        return await this.postModel.find().sort({ createdAt: -1 });
    }

    async findById(id) {
        let post = await this.postModel.findById(id);
        if (!post) throw new NotFoundException('Post not found');
        return post
    }

    async postUpdata(id, data) {
        let post = await this.postModel.findById(id);
        if (!post) throw new NotFoundException('Post not found');
        await this.postModel.findByIdAndUpdate(id, data);
        return { message: 'Post update successfully', status: 200 }
    }

    async postDelete(id) {
        let post = await this.postModel.findById(id);
        if (!post) throw new NotFoundException('Post not found');
        await this.postModel.findOneAndDelete(id);
        return { message: 'Post delete successfully', status: 200 }
    }
}
