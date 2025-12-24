import { Controller, Post, Get, Body, Param, Put, HttpCode, Delete } from '@nestjs/common';
import { PostsService } from './post.service';
import { ObjectId } from 'mongoose';


@Controller('posts')

export class PostsController {
    constructor(private readonly postsService: PostsService) { }

    @HttpCode(201)
    @Post('create')
    create(@Body() data: any) {
        return this.postsService.create(data);
    }

    @Get('all')
    findAll() {
        return this.postsService.findAll();
    }

    @Get('/:id')
    findByIdPost(@Param('id') id: string) {
        return this.postsService.findById(id);
    }

    @Put('/update/:id')
    update(@Param('id') id: string, @Body() data: string) {
        return this.postsService.postUpdata(id, data);
    }

    @Delete('delete/:id')
    delete(@Param('id') id: string) {
        return this.postsService.postDelete(id)
    }
}
