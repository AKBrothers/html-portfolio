import { Schema, model, Document } from 'mongoose';

export interface TemplateDocument extends Document {
  name: string;
  description?: string;
  imageUrl: string;
  width: number;
  height: number;
  createdAt: Date;
  updatedAt: Date;
}

const templateSchema = new Schema<TemplateDocument>(
  {
    name: { type: String, required: true },
    description: { type: String },
    imageUrl: { type: String, required: true },
    width: { type: Number, required: true },
    height: { type: Number, required: true },
  },
  { timestamps: true }
);

const Template = model<TemplateDocument>('Template', templateSchema);
export default Template;

