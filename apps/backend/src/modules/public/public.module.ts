import { Module } from '@nestjs/common';
import { NotificationsModule } from '../../notifications/notifications.module';
import { PaymentGatewaysModule } from '../../payment-gateways/payment-gateways.module';
import { BillShareModule } from '../bill-share/bill-share.module';
import { OrdersModule } from '../orders/orders.module';
import { RatingsModule } from '../ratings/ratings.module';
import { TablesModule } from '../tables/tables.module';
import { PublicBillController } from './public-bill.controller';
import { PublicBillService } from './public-bill.service';
import { PublicKioskController } from './public-kiosk.controller';
import { PublicKioskService } from './public-kiosk.service';
import { PublicMenuController } from './public-menu.controller';
import { PublicMenuService } from './public-menu.service';
import { PublicReservationsController } from './public-reservations.controller';
import { PublicReservationsService } from './public-reservations.service';
import { ReservationsModule } from '../reservations/reservations.module';

@Module({
  imports: [
    OrdersModule,
    NotificationsModule,
    PaymentGatewaysModule,
    TablesModule,
    RatingsModule,
    BillShareModule,
    ReservationsModule,
  ],
  controllers: [
    PublicMenuController,
    PublicKioskController,
    PublicBillController,
    PublicReservationsController,
  ],
  providers: [
    PublicMenuService,
    PublicKioskService,
    PublicBillService,
    PublicReservationsService,
  ],
})
export class PublicModule {}
