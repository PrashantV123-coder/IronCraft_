import { Body, Controller, Delete, Get, Param, Post, Put, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

@Controller('api/book-slots')
export class BookSlotsController {
  constructor(@InjectModel('BookSlot') private model: Model<any>) {}

  @Get()
  async list() {
    return { success: true, bookSlots: await this.model.find().sort({ createdAt: -1 }) };
  }

  @Post()
  async create(@Body() body: any) {
    return { success: true, bookSlot: await this.model.create(body) };
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() body: any) {
    const doc = await this.model.findByIdAndUpdate(id, { status: body.status }, { new: true, runValidators: true });
    if (!doc) throw new NotFoundException('Slot not found');
    return { success: true, bookSlot: doc };
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    const doc = await this.model.findByIdAndDelete(id);
    if (!doc) throw new NotFoundException('Slot not found');
    return { success: true, message: 'Deleted successfully' };
  }
}
