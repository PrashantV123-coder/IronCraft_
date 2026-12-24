import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { models } from './schemas';
import { UsersController } from './auth/users.controller';
import { SellerController } from './auth/seller.controller';
import { DesignsController } from './designs.controller';
import { OrdersController } from './orders.controller';
import { BookSlotsController } from './book-slots.controller';
import { SlotTimeController } from './slot-time.controller';
import { HealthController } from './health.controller';

@Module({
  imports: [
    MongooseModule.forRootAsync({ useFactory: () => ({ uri: process.env.DB_CONNECT }) }),
    MongooseModule.forFeature(models('user', 'seller', 'Design', 'Order', 'BookSlot', 'SlotTiming', 'BlacklistToken')),
  ],
  controllers: [UsersController, SellerController, DesignsController, OrdersController, BookSlotsController, SlotTimeController, HealthController],
})
export class AppModule {}
