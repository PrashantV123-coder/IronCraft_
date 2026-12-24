import { Schema } from 'mongoose';
const str = { type: String, required: true };
const opt = { type: String, default: '' };
const make = (def: any) => new Schema<any>(def, { timestamps: true });
const status = (values: string[]) => ({ type: String, enum: values, default: 'pending' });
const account = () => make({
  name: { ...str, minlength: 3 },
  email: { ...str, unique: true, match: /\S+@\S+\.\S+/ },
  password: { ...str, select: false },
});
const Seller = account();
(Seller.path('email') as any).lowercase();

export const schemas = {
  user: account(),
  seller: Seller,
  Design: make({
    category: { ...str, enum: ['gate', 'shutter', 'grill', 'window', 'ladder', 'welding', 'otherservices'] },
    productName: str,
    productData: new Schema({ url: str, description: opt, uses: opt }, { _id: false }),
  }),
  Order: make({ product: str, selectedImage: str, name: str, quantity: { type: Number, required: true }, size: opt, contact: str, status: status(['pending', 'progress', 'complete', 'cancelled']) }),
  BookSlot: make({ name: str, contact: str, service: str, date: str, time: str, selectedImage: opt, status: status(['pending', 'approved', 'completed', 'cancelled']) }),
  SlotTiming: make({ from: str, to: str }),
  BlacklistToken: new Schema({ token: { ...str, unique: true }, createdAt: { type: Date, default: Date.now, expires: 86400 } }),
};
export const models = (...names: (keyof typeof schemas)[]) => names.map((name) => ({ name, schema: schemas[name] }));
