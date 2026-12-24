import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

@Controller('api/orders')
export class OrdersController {
  constructor(@InjectModel('Order') private model: Model<any>) {}

  @Get()
  async list() {
    return { success: true, orders: await this.model.find().sort({ createdAt: -1 }) };
  }

  @Post()
  async create(@Body() body: any) {
    return { success: true, order: await this.model.create(body) };
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() body: any) {
    const doc = await this.model.findByIdAndUpdate(id, body, { new: true, runValidators: true });
    return { success: true, order: doc };
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    const doc = await this.model.findByIdAndDelete(id);
    return { success: true, message: 'Deleted successfully' };
  }
}
