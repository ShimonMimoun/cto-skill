import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import CategoryPageContent from './CategoryPageContent';
import { CATEGORIES } from '@/lib/constants';

interface Props {
  params: Promise<{ category: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  const cat = CATEGORIES.find((c) => c.id === category);
  if (!cat) return { title: 'Not Found' };
  return {
    title: `${cat.label} — AI Assets`,
    description: cat.description,
  };
}

export async function generateStaticParams() {
  return CATEGORIES.map((cat) => ({ category: cat.id }));
}

export default async function CategoryPage({ params }: Props) {
  const { category } = await params;
  const cat = CATEGORIES.find((c) => c.id === category);
  if (!cat) notFound();
  return <CategoryPageContent category={category} />;
}
