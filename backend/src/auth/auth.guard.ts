import { CanActivate, ExecutionContext, Injectable, UnauthorizedException, mixin } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import * as jwt from 'jsonwebtoken';

export const tokenOf = (req: any): string | undefined => req.cookies?.token || req.headers.authorization?.split(' ')[1];

export function AuthGuard(role: 'user' | 'seller') {
  @Injectable()
  class Guard implements CanActivate {
    constructor(
      @InjectModel(role) readonly accounts: Model<any>,
      @InjectModel('BlacklistToken') readonly blacklist: Model<any>,
    ) {}
    async canActivate(ctx: ExecutionContext) {
      const req = ctx.switchToHttp().getRequest();
      const token = tokenOf(req);
      if (!token || (await this.blacklist.findOne({ token }))) throw new UnauthorizedException();
      try {
        const { _id } = jwt.verify(token, process.env.JWT_SECRET!) as any;
        req.account = await this.accounts.findById(_id);
      } catch {
        throw new UnauthorizedException();
      }
      if (!req.account) throw new UnauthorizedException();
      return true;
    }
  }
  return mixin(Guard);
}
