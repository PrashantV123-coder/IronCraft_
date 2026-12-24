import { BadRequestException } from '@nestjs/common';
import { Model } from 'mongoose';
import * as bcrypt from 'bcrypt';
import * as jwt from 'jsonwebtoken';

export function validate(body: any, key: 'error' | 'errors', register: boolean) {
  const bad: { path: string; msg: string }[] = [];
  if (register && !(typeof body.name === 'string' && body.name.length >= 3)) bad.push({ path: 'name', msg: 'name must be at least 3 characters long' });
  if (typeof body.email !== 'string' || !/^\S+@\S+\.\S+$/.test(body.email)) bad.push({ path: 'email', msg: 'Please enter a valid email' });
  if (typeof body.password !== 'string' || body.password.length < 6) bad.push({ path: 'password', msg: 'Password must be at least 6 characters long' });
  if (bad.length) throw new BadRequestException({ [key]: bad });
}

const session = (doc: any) => {
  const { password, ...safe } = doc.toObject();
  return { token: jwt.sign({ _id: doc._id }, process.env.JWT_SECRET!, { expiresIn: '1d' }), safe };
};

export async function register(model: Model<any>, { name, email, password }: any, taken: object) {
  if (await model.findOne({ email })) throw new BadRequestException(taken);
  return session(await model.create({ name, email, password: await bcrypt.hash(password, 10) }));
}

export async function login(model: Model<any>, { email, password }: any) {
  const doc: any = await model.findOne({ email }).select('+password');
  return doc && (await bcrypt.compare(password, doc.password)) ? session(doc) : null;
}
