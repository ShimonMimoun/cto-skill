import mongoose, { Schema, Document } from 'mongoose';

export interface IAsset extends Document {
  title: string;
  slug: string;
  description: string;
  longDescription?: string;
  category: 'hooks' | 'steering' | 'mcp' | 'powers' | 'agents' | 'specs';
  tags: mongoose.Types.ObjectId[];
  author: mongoose.Types.ObjectId;
  content: string;
  language?: string;
  version?: string;
  githubUrl?: string;
  npmUrl?: string;
  demoUrl?: string;
  downloads: number;
  likes: number;
  likedBy: mongoose.Types.ObjectId[];
  copies: number;
  views: number;
  featured: boolean;
  verified: boolean;
  status: 'draft' | 'published' | 'archived';
  readme?: string;
  changelog?: string;
  requirements?: string[];
  exampleUsage?: string;
  compatibility?: string[];
  createdAt: Date;
  updatedAt: Date;
}

const AssetSchema = new Schema<IAsset>(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true },
    description: { type: String, required: true, maxlength: 500 },
    longDescription: { type: String },
    category: {
      type: String,
      required: true,
      enum: ['hooks', 'steering', 'mcp', 'powers', 'agents', 'specs'],
    },
    tags: [{ type: Schema.Types.ObjectId, ref: 'Tag' }],
    author: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    content: { type: String, required: true },
    language: { type: String },
    version: { type: String, default: '1.0.0' },
    githubUrl: { type: String },
    npmUrl: { type: String },
    demoUrl: { type: String },
    downloads: { type: Number, default: 0 },
    likes: { type: Number, default: 0 },
    likedBy: [{ type: Schema.Types.ObjectId, ref: 'User' }],
    copies: { type: Number, default: 0 },
    views: { type: Number, default: 0 },
    featured: { type: Boolean, default: false },
    verified: { type: Boolean, default: false },
    status: { type: String, enum: ['draft', 'published', 'archived'], default: 'published' },
    readme: { type: String },
    changelog: { type: String },
    requirements: [{ type: String }],
    exampleUsage: { type: String },
    compatibility: [{ type: String }],
  },
  { timestamps: true }
);

AssetSchema.index(
  { title: 'text', description: 'text', longDescription: 'text' },
  { language_override: 'dummyLanguageField' }
);
AssetSchema.index({ category: 1, status: 1 });
AssetSchema.index({ likes: -1, downloads: -1, createdAt: -1 });

export default mongoose.models.Asset || mongoose.model<IAsset>('Asset', AssetSchema);
