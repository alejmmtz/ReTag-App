import { randomBytes } from 'node:crypto';
import { Injectable, Logger } from '@nestjs/common';
import { hash } from 'argon2';
import { DataSource, EntityManager, In } from 'typeorm';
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
const STORE_DESCRIPTION_PREFIX = 'Demo store featuring ';

@Injectable()
export class DemoSeedService {
  private readonly logger = new Logger(DemoSeedService.name);

  constructor(private readonly dataSource: DataSource) {}

  async seed(): Promise<void> {
    const existingStore = await this.dataSource
      .getRepository(StoreEntity)
      .findOneBy({ id: STORE_ID });
    if (
      existingStore &&
      !existingStore.description?.startsWith(STORE_DESCRIPTION_PREFIX)
    )
      return;

    await this.dataSource.transaction(async (tx) => {
      await tx.query('SELECT pg_advisory_xact_lock($1)', [1467240614]);
      const storeToClean = await tx.findOneBy(StoreEntity, { id: STORE_ID });
      if (storeToClean) {
        if (storeToClean.description?.startsWith(STORE_DESCRIPTION_PREFIX)) {
          await this.cleanExistingContent(tx, storeToClean);
        }
        return;
      }
      const now = Date.now();
      const passwordHash = await hash(randomBytes(32));
      const people = await tx.save(
        UserEntity,
        await Promise.all(
          demoPeople.map(async (person, index) => ({
            name: person.name,
            username: await this.availableUsername(
              tx,
              person.name.toLowerCase(),
            ),
            email: `${person.name.toLowerCase()}@retag-demo.invalid`,
            phone: `+120255501${String(index).padStart(2, '0')}`,
            passwordHash,
            profilePicture: person.photo,
            role: UserRoleEnum.USER,
            description: person.description,
            createdAt: new Date(now - (90 + index) * DAY),
          })),
        ),
      );
      const storeUser = await tx.save(UserEntity, {
        name: demoStore.name,
        username: await this.availableUsername(tx, 'resika'),
        email: 'resika@retag-demo.invalid',
        phone: '+12025550150',
        passwordHash,
        profilePicture: demoStore.logo,
        role: UserRoleEnum.STORE,
        description: 'Curated vintage, graphic tees and secondhand denim.',
      });
      const store = await tx.save(StoreEntity, {
        id: STORE_ID,
        userId: storeUser.id,
        storeName: demoStore.name,
        description: 'Curated vintage, graphic tees and secondhand denim.',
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
          description: item.description,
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
          caption: `${item.name} by ${item.brand}. ${item.description}`,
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
          description: item.description,
          store,
          status: EventStatusEnum.UPCOMING,
          startsAt,
          endsAt: new Date(startsAt.getTime() + 3 * 60 * 60 * 1000),
          location: 'Cali, Colombia',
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
          caption: `${item.title}. ${item.description}`,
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

  private async availableUsername(
    tx: EntityManager,
    base: string,
  ): Promise<string> {
    let username = base;
    let suffix = 1;
    while (await tx.existsBy(UserEntity, { username })) {
      username = suffix === 1 ? `${base}_vintage` : `${base}_vintage_${suffix}`;
      suffix++;
    }
    return username;
  }

  private async cleanExistingContent(
    tx: EntityManager,
    store: StoreEntity,
  ): Promise<void> {
    const usernames = [
      ...demoPeople.map((person) => person.name.toLowerCase()),
      'resika',
    ];
    const accounts = await tx.findBy(UserEntity, {
      email: In(usernames.map((name) => `${name}@retag-demo.invalid`)),
    });

    for (const account of accounts) {
      const base = account.email.split('@')[0];
      const username =
        account.username === `demo_${base}`
          ? await this.availableUsername(tx, base)
          : account.username;
      await tx.update(UserEntity, account.id, {
        username,
        description: account.description?.replace(/^Demo profile · /, ''),
      });
    }

    const authorIds = accounts.map((account) => account.id);
    await tx.query(
      'UPDATE garments SET description = substr(description, length($2) + 1) WHERE seller_id = ANY($1::uuid[]) AND starts_with(description, $2)',
      [authorIds, 'Demo listing · '],
    );
    await tx.query(
      'UPDATE posts SET caption = substr(caption, length($2) + 1) WHERE user_id = ANY($1::uuid[]) AND starts_with(caption, $2)',
      [authorIds, 'Demo · '],
    );
    await tx.query(
      `UPDATE events
       SET description = CASE WHEN starts_with(description, $2) THEN substr(description, length($2) + 1) ELSE description END,
           location = CASE WHEN location = $3 THEN $4 ELSE location END
       WHERE store_id = $1 AND (starts_with(description, $2) OR location = $3)`,
      [
        store.id,
        'Demo event · ',
        'Cali, Colombia · demo venue',
        'Cali, Colombia',
      ],
    );
    await tx.update(StoreEntity, store.id, {
      description: store.description?.replace(
        /^Demo store featuring curated/,
        'Curated',
      ),
    });
  }
}
