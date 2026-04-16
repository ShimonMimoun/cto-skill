export type AssetCategory = 'hooks' | 'steering' | 'mcp' | 'powers' | 'agents' | 'specs';

export interface User {
  _id: string;
  name: string;
  email: string;
  image?: string;
  github?: string;
  bio?: string;
  role: 'user' | 'admin';
  createdAt: string;
  updatedAt: string;
}

export interface Tag {
  _id: string;
  name: string;
  slug: string;
  color: string;
}

export interface Asset {
  _id: string;
  title: string;
  slug: string;
  description: string;
  longDescription?: string;
  category: AssetCategory;
  tags: Tag[] | string[];
  author: User | string;
  content: string;
  language?: string;
  version?: string;
  githubUrl?: string;
  npmUrl?: string;
  demoUrl?: string;
  downloads: number;
  likes: number;
  likedBy: string[];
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
  createdAt: string;
  updatedAt: string;
}

export interface Comment {
  _id: string;
  asset: string;
  author: User | string;
  content: string;
  likes: number;
  likedBy: string[];
  replies?: Comment[];
  parentComment?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Collection {
  _id: string;
  name: string;
  description?: string;
  assets: Asset[] | string[];
  author: User | string;
  isPublic: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Notification {
  _id: string;
  user: string;
  type: 'like' | 'comment' | 'follow' | 'featured' | 'mention';
  message: string;
  link?: string;
  read: boolean;
  createdAt: string;
}

export interface FiltersState {
  category?: AssetCategory | '';
  tags?: string[];
  search?: string;
  sort?: 'newest' | 'popular' | 'downloads' | 'trending';
  verified?: boolean;
  featured?: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface CategoryMeta {
  id: AssetCategory;
  label: string;
  description: string;
  icon: string;
  color: string;
  gradient: string;
}
