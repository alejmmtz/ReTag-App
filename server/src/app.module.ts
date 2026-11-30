import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { TransactionsModule } from './transactions/transactions.module';
import { CartsModule } from './bags/bags.module';
import { EventsModule } from './events/events.module';
import { PostsModule } from './posts/posts.module';
import { CatalogsModule } from './catalogs/catalogs.module';
import { GarmentsModule } from './garments/garments.module';
import { StoresModule } from './stores/stores.module';
import {
  APP_CONFIG,
  AppConfigModule,
  type ConfigService,
} from './config/app-config.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import pg from 'pg';
import { NotificationsModule } from './notifications/notifications.module';
import { AuthModule } from './auth/auth.module';
import { UploadsModule } from './uploads/uploads.module';
import { DemoSeedService } from './demo/demo-seed.service';

@Module({
  imports: [
    AppConfigModule.forRoot(),
    TypeOrmModule.forRootAsync({
      inject: [APP_CONFIG],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        driver: pg,
        host: configService.get<string>('DB_HOST'),
        port: Number(configService.get<string>('DB_PORT')),
        username: configService.get<string>('DB_USERNAME'),
        password: configService.get<string>('DB_PASSWORD'),
        database: configService.get<string>('DB_DATABASE'),
        autoLoadEntities: true,
        synchronize: configService.get<string>('DB_SYNC') === 'true',
        ssl: configService.get<string>('NODE_ENV') === 'production',
      }),
    }),
    UsersModule,
    StoresModule,
    GarmentsModule,
    CatalogsModule,
    PostsModule,
    EventsModule,
    CartsModule,
    TransactionsModule,
    NotificationsModule,
    AuthModule,
    UploadsModule,
  ],
  controllers: [AppController],
  providers: [AppService, DemoSeedService],
})
export class AppModule {}
