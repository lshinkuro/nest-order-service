import { Controller, Get, Post, Inject } from '@nestjs/common';
import { AppService } from './app.service';
import { ClientProxy } from '@nestjs/microservices';


@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    @Inject('NOTIF_SERVICE') private client: ClientProxy
  ) {}

  @Post('order')
  createOrder() {
    const payload = {
      orderId: 'ORDER-XYZ',
      userId: 123,
      email: 'user@example.com',
      total: 25000,
    };

    this.client.emit('order_created', payload);
    return { status: 'order sent to queue' };
  }

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }
}
