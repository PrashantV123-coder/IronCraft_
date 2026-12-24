import { Controller, Get } from '@nestjs/common';

@Controller()
export class HealthController {
  @Get()
  check() {
    return { success: true, message: 'IronCraft Backend is running' };
  }
}
