import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { registerAppGlobals } from './app-bootstrap';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  registerAppGlobals(app);

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
