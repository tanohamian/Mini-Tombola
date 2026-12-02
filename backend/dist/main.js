import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { ValidationPipe } from '@nestjs/common';
async function bootstrap() {
    const app = await NestFactory.create(AppModule);
    await app.listen(process.env.PORT ?? 3000);
    app.setGlobalPrefix('/api/v1');
    app.enableCors({
        origin: '*'
    });
    app.useGlobalPipes(new ValidationPipe({
        whitelist: true,
        transform: true
    }));
}
await bootstrap();
//# sourceMappingURL=main.js.map