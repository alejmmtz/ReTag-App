import { randomBytes } from 'node:crypto';
import { Injectable, Logger } from '@nestjs/common';
import { hash } from 'argon2';
import { DataSource } from 'typeorm';
import { BrandEntity } from '../catalogs/entities/brand.entity';
import { CategoryEntity } from '../catalogs/entities/category.entity';
import { ColorEntity } from '../catalogs/entities/color.entity';
import { SizeEntity } from '../catalogs/entities/size.entity';
import {
  EventStatusEnum,
  GarmentConditionEnum,
  GarmentStatus,
  MaterialEnum,
  PostTypeEnum,
  TransactionTypeEnum,
  UserRoleEnum,
} from '../common/types/enums';
import { EventEntity } from '../events/entities/event.entity';
import { EventImageEntity } from '../events/entities/event-image.entity';
import { GarmentEntity } from '../garments/entities/garment.entity';
import { GarmentImageEntity } from '../garments/entities/garment-image.entity';
import { PostEntity } from '../posts/entities/post.entity';
import { PostImageEntity } from '../posts/entities/post-image.entity';
import { StoreEntity } from '../stores/entities/store.entity';
import { StoreImage } from '../stores/entities/store-image.entity';
import { UserEntity } from '../users/entities/user.entity';
import { demoEvents, demoGarments, demoPeople, demoStore } from './demo-data';

const STORE_ID = '76c9826e-b286-49f4-8d09-341a0374c1fb';
const DAY = 86_400_000;

@Injectable()
export class DemoSeedService {
  private readonly logger = new Logger(DemoSeedService.name);

  constructor(private readonly dataSource: DataSource) {}

  async seed(): Promise<void> {
    // The store row is the seed marker. Only this transaction creates it.
    if (
      await this.dataSource
        .getRepository(StoreEntity)
        .existsBy({ id: STORE_ID })
    )
      return;

    await this.dataSource.transaction(async (tx) => {
      await tx.query('SELECT pg_advisory_xact_lock($1)', [1467240614]);
      if (await tx.existsBy(StoreEntity, { id: STORE_ID })) return;

      const now = Date.now();
      const passwordHash = await hash(randomBytes(32));
      const people = await tx.save(
        UserEntity,
        demoPeople.map((person, index) => ({
          name: person.name,
          username: `demo_${person.name.toLowerCase()}`,
          email: `${person.name.toLowerCase()}@retag-demo.invalid`,
          phone: `+120255501${String(index).padStart(2, '0')}`,
          passwordHash,
          profilePicture: person.photo,
          role: UserRoleEnum.USER,
          description: `Demo profile · ${person.description}`,
          createdAt: new Date(now - (90 + index) * DAY),
        })),
      );
      const storeUser = await tx.save(UserEntity, {
        name: demoStore.name,
        username: 'demo_resika',
        email: 'resika@retag-demo.invalid',
        phone: '+12025550150',
        passwordHash,
        profilePicture: demoStore.logo,
        role: UserRoleEnum.STORE,
        description:
          'Demo profile · Curated vintage, graphic tees and secondhand denim.',
      });
      const store = await tx.save(StoreEntity, {
        id: STORE_ID,
        userId: storeUser.id,
        storeName: demoStore.name,
        description:
          'Demo store featuring curated vintage, graphic tees and secondhand denim.',
        location: 'Cali, Colombia',
        schedule: 'Saturday and Sunday · 11:00–17:00',
      });
      await tx.save(StoreImage, [
        { store, url: demoStore.logo, isProfile: true },
        { store, url: demoStore.banner, isCover: true },
      ]);

      const [brands, categories, sizes, colors] = await Promise.all([
        tx.find(BrandEntity),
        tx.find(CategoryEntity),
        tx.find(SizeEntity),
        tx.find(ColorEntity),
      ]);
      const brandByName = new Map(
        brands.map((brand) => [brand.name.trim().toLowerCase(), brand]),
      );
      const categoryByName = new Map(
        categories.map((category) => [
          category.name.trim().toLowerCase(),
          category,
        ]),
      );
      const colorByName = new Map(
        colors.map((color) => [color.name.trim().toLowerCase(), color]),
      );
      const hatCategory = 'hats & caps';
      if (!categoryByName.has(hatCategory)) {
        categoryByName.set(
          hatCategory,
          await tx.save(CategoryEntity, {
            name: 'Hats & Caps',
            waterWaste: 1200,
          }),
        );
      }
      const unisexSizes = ['S', 'M', 'L'].map((label) =>
        sizes.find((size) => size.type === 'unisex' && size.label === label),
      );
      const denimSizes = ['30', '32', '34'].map((label) =>
        sizes.find((size) => size.type === 'mens' && size.label === label),
      );

      for (const [index, item] of demoGarments.entries()) {
        const brand = brandByName.get(item.brand.toLowerCase());
        const category = categoryByName.get(item.category.toLowerCase());
        const denim = item.category === 'Jeans / Denim';
        const size = (denim ? denimSizes : unisexSizes)[index % 3];
        const color = colorByName.get(item.color.toLowerCase());
        if (!brand || !category || !size || !color) {
          throw new Error(`Missing demo garment catalog data for ${item.name}`);
        }

        const fromStore = index % 4 === 0;
        // User-owned garments go to the roster in order so every demo profile has a closet.
        const seller = fromStore
          ? storeUser
          : people[(index - Math.ceil(index / 4)) % people.length];
        const createdAt = new Date(now - (index + 1) * 60 * 60 * 1000);
        const tradeOnly = index % 5 === 3;
        const garment = await tx.save(GarmentEntity, {
          name: item.name,
          description: `Demo listing · ${item.description}`,
          seller,
          store: fromStore ? store : undefined,
          category,
          brand,
          size,
          colors: [color],
          material:
            item.category === 'Jackets & Coats'
              ? MaterialEnum.POLIESTER
              : MaterialEnum.COTTON,
          datePurchased: new Date(now - (35 + index * 3) * DAY),
          createdAt,
          status: GarmentStatus.AVAILABLE,
          transactionType: tradeOnly
            ? TransactionTypeEnum.TRADE
            : index % 3 === 1
              ? TransactionTypeEnum.SALE
              : TransactionTypeEnum.BOTH,
          price: tradeOnly ? undefined : item.price,
          condition:
            index % 3 === 0
              ? GarmentConditionEnum.VERYGOOD
              : GarmentConditionEnum.GOOD,
          waterSaved: Number(category.waterWaste),
        });
        const images = item.images.map((url, imageIndex) => ({
          url,
          isCover: imageIndex === 0,
        }));
        await tx.save(
          GarmentImageEntity,
          images.map((image) => ({ ...image, garment })),
        );
        const post = await tx.save(PostEntity, {
          userId: seller,
          garmentId: garment,
          postType: PostTypeEnum.OFFER,
          caption: `Demo · ${item.name} by ${item.brand}. ${item.description}`,
          createdAt,
        });
        await tx.save(
          PostImageEntity,
          images.map((image) => ({ ...image, post })),
        );
      }

      for (const [index, item] of demoEvents.entries()) {
        const startsAt = new Date(now + (7 + index * 7) * DAY);
        startsAt.setUTCHours(20, 0, 0, 0); // 3 p.m. in Cali.
        const event = await tx.save(EventEntity, {
          title: item.title,
          description: `Demo event · ${item.description}`,
          store,
          status: EventStatusEnum.UPCOMING,
          startsAt,
          endsAt: new Date(startsAt.getTime() + 3 * 60 * 60 * 1000),
          location: 'Cali, Colombia · demo venue',
          capacity: 20 + index * 5,
        });
        await tx.save(EventImageEntity, {
          event,
          url: item.photo,
          isCover: true,
        });
        const post = await tx.save(PostEntity, {
          eventId: event,
          userId: storeUser,
          postType: PostTypeEnum.EVENT,
          caption: `Demo · ${item.title}. ${item.description}`,
          createdAt: new Date(now - (index * 4 + 2) * 60 * 60 * 1000),
        });
        await tx.save(PostImageEntity, {
          post,
          url: item.photo,
          isCover: true,
        });
      }
      this.logger.log(
        `Seeded ${people.length} demo profiles, ${demoGarments.length} garments and ${demoEvents.length} events.`,
      );
    });
  }
}
