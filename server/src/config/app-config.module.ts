import { Module, type DynamicModule } from '@nestjs/common';

export const APP_CONFIG = Symbol('APP_CONFIG');
export type { ConfigService } from '@nestjs/config';

@Module({})
export class AppConfigModule {
  static async forRoot(): Promise<DynamicModule> {
    const { ConfigModule, ConfigService } = await import('@nestjs/config');

    return {
      module: AppConfigModule,
      global: true,
      imports: [await ConfigModule.forRoot()],
      providers: [{ provide: APP_CONFIG, useExisting: ConfigService }],
      exports: [APP_CONFIG],
    };
  }
}
