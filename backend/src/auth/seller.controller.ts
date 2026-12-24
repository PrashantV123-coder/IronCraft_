import { UnauthorizedException, Body, Controller, Get, HttpCode, Post, Req, Res, UseGuards } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { AuthGuard, tokenOf } from './auth.guard';
import { login, register, validate } from './auth.service';

@Controller('seller')
export class SellerController {
  constructor(
    @InjectModel('seller') private accounts: Model<any>,
    @InjectModel('BlacklistToken') private blacklist: Model<any>,
  ) {}

  @Post('register')
  async register(@Body() body: any) {
    validate(body, 'errors', true);
    const { token, safe } = await register(this.accounts, body, { message: 'Seller already exist' });
    return { token, seller: safe };
  }

  @Post('login')
  @HttpCode(200)
  async login(@Body() body: any, @Res({ passthrough: true }) res: any) {
    validate(body, 'errors', false);
    const result = await login(this.accounts, body);
    if (!result) throw new UnauthorizedException('Invalid email or password');
    res.cookie('token', result.token);
    return { token: result.token, seller: result.safe };
  }

  @Get('profile')
  @UseGuards(AuthGuard('seller'))
  profile(@Req() req: any) {
    return { seller: req.account };
  }

  @Post('logout')
  @HttpCode(200)
  @UseGuards(AuthGuard('seller'))
  async logout(@Req() req: any, @Res({ passthrough: true }) res: any) {
    await this.blacklist.create({ token: tokenOf(req) });
    res.clearCookie('token');
    return { message: 'Logout successfully' };
  }
}
