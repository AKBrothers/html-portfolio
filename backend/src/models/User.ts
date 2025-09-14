import { Schema, model, Document } from 'mongoose';

export interface UserDocument extends Document {
  email: string;
  name?: string;
  passwordHash?: string;
  googleId?: string;
  avatarUrl?: string;
  createdAt: Date;
  updatedAt: Date;
}

const userSchema = new Schema<UserDocument>(
  {
    email: { type: String, required: true, unique: true, index: true },
    name: { type: String },
    passwordHash: { type: String },
    googleId: { type: String },
    avatarUrl: { type: String },
  },
  { timestamps: true }
);

const User = model<UserDocument>('User', userSchema);
export default User;

