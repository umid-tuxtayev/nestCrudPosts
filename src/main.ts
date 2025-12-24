import { NestFactory } from "@nestjs/core"
import { AppModule } from "./app.module";

async function bootstrap() {
    try {
        let app = await NestFactory.create(AppModule);
        app.setGlobalPrefix('api');

        let PORT = process.env.PORT || 3000;
        app.listen(PORT, () => console.log(`Server is running on ${PORT}-port`));
    } catch (error) {
        console.log('server filed to start')
    }
}

bootstrap()