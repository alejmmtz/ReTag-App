import { NestFactory } from '@nestjs/core';
import type { NestExpressApplication } from '@nestjs/platform-express';
import { join } from 'path';
import { AppModule } from './app.module';
import { DemoSeedService } from './demo/demo-seed.service';
import {
  LEGACY_UPLOADS_DIR,
  LEGACY_UPLOADS_PREFIX,
} from './uploads/uploads.constants';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  app.setGlobalPrefix('/api');

  app.useStaticAssets(join(process.cwd(), LEGACY_UPLOADS_DIR), {
    prefix: LEGACY_UPLOADS_PREFIX,
  });

  app.enableCors({
    origin: ['http://localhost:3000', 'https://retag-app-client.vercel.app'],
  });

  if (
    (process.env.RETAG_DEMO_SEED ??
      String(process.env.VERCEL_ENV === 'production')) === 'true'
  ) {
    await app.init();
    await app.get(DemoSeedService).seed();
  }

  await app.listen(Number(process.env.PORT ?? 3001), '0.0.0.0');
}
void bootstrap();
