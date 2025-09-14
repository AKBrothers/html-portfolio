import { Schema, model, Document, Types } from 'mongoose';

export interface MemeDocument extends Document {
  ownerId: Types.ObjectId;
  templateId?: Types.ObjectId;
  title?: string;
  json: any;
  imageUrl?: string;
  width: number;
  height: number;
  createdAt: Date;
  updatedAt: Date;
}

const memeSchema = new Schema<MemeDocument>(
  {
    ownerId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    templateId: { type: Schema.Types.ObjectId, ref: 'Template' },
    title: { type: String },
    json: { type: Schema.Types.Mixed, required: true },
    imageUrl: { type: String },
    width: { type: Number, required: true },
    height: { type: Number, required: true },
  },
  { timestamps: true }
);

const Meme = model<MemeDocument>('Meme', memeSchema);
export default Meme;

