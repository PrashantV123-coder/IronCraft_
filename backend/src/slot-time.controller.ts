import { Body, Controller, Delete, Get, HttpCode, Post } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

@Controller('api/slot-time')
export class SlotTimeController {
  constructor(@InjectModel('SlotTiming') private model: Model<any>) {}

  @Get()
  async get() {
    return { success: true, slot: await this.model.findOne() };
  }

  @Post()
  @HttpCode(200)
  async save(@Body() body: any) {
    const slot = await this.model.findOneAndUpdate({}, body, { new: true, upsert: true, runValidators: true });
    return { success: true, slot };
  }

  @Delete()
  async remove() {
    await this.model.deleteMany({});
    return { success: true, message: 'Deleted successfully' };
  }
}
