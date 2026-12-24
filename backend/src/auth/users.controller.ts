import { BadRequestException, Body, Controller, Get, HttpCode, Post, Req, Res, UseGuards } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { AuthGuard, tokenOf } from './auth.guard';
import { login, register, validate } from './auth.service';

@Controller('users')
export class UsersController {
  constructor(
    @InjectModel('user') private accounts: Model<any>,
    @InjectModel('BlacklistToken') private blacklist: Model<any>,
  ) {}

  @Post('register')
  async register(@Body() body: any) {
    validate(body, 'error', true);
    const { token, safe } = await register(this.accounts, body, { error: 'User with this email already exists' });
    return { token, user: safe };
  }

  @Post('login')
  @HttpCode(200)
  async login(@Body() body: any, @Res({ passthrough: true }) res: any) {
    validate(body, 'error', false);
    const result = await login(this.accounts, body);
    if (!result) throw new BadRequestException('Invalid email or password');
    res.cookie('token', result.token);
    return { token: result.token, user: result.safe };
  }

  @Get('profile')
  @UseGuards(AuthGuard('user'))
  profile(@Req() req: any) {
    return { user: req.account };
  }

  @Get('logout')
  @HttpCode(200)
  @UseGuards(AuthGuard('user'))
  async logout(@Req() req: any, @Res({ passthrough: true }) res: any) {
    await this.blacklist.create({ token: tokenOf(req) });
    res.clearCookie('token');
    return { message: 'Logout successfully' };
  }
}
