import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import AssetDetailContent from './AssetDetailContent';
import { CATEGORIES } from '@/lib/constants';

interface Props {
  params: Promise<{ category: string; slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category, slug } = await params;
  try {
    const res = await fetch(
      `${process.env.NEXTAUTH_URL || 'http://localhost:3000'}/api/assets/${slug}`,
      { next: { revalidate: 60 } }
    );
    if (!res.ok) return { title: 'Asset Not Found' };
    const { asset } = await res.json();
    return {
      title: `${asset.title} — CTO Hub`,
      description: asset.description,
    };
  } catch {
    return { title: 'CTO Hub' };
  }
}

export default async function AssetPage({ params }: Props) {
  const { category, slug } = await params;
  const cat = CATEGORIES.find((c) => c.id === category);
  if (!cat) notFound();
  return <AssetDetailContent slug={slug} />;
}
