import mongoose, { Schema, Document } from 'mongoose';

export interface ITag extends Document {
  name: string;
  slug: string;
  color: string;
  count: number;
}

const TagSchema = new Schema<ITag>(
  {
    name: { type: String, required: true, unique: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true },
    color: { type: String, default: '#a23b6c' },
    count: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.models.Tag || mongoose.model<ITag>('Tag', TagSchema);
