import { Module } from "@nestjs/common";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { MongooseModule } from "@nestjs/mongoose";
import { PostsModule } from "./post.module";

@Module({
    imports: [
        ConfigModule.forRoot({ envFilePath: ".env", isGlobal: true }), 
        MongooseModule.forRootAsync({
            imports:[ConfigModule],
            inject: [ConfigService],
            useFactory: (config: ConfigService) => ({
                uri: config.get<string>('MONGO_URI'),
            })
        }),
        PostsModule
    ],
    exports: [],
    providers: [],
    controllers: []
})


export class AppModule { };