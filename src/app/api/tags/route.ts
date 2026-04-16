import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Tag from '@/lib/models/Tag';

export async function GET(_req: NextRequest) {
  try {
    await dbConnect();
    const tags = await Tag.find({}).sort({ count: -1 }).limit(50).lean();
    return NextResponse.json({ tags });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Failed' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    await dbConnect();
    const { name, color } = await req.json();
    const slug = name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
    const tag = await Tag.findOneAndUpdate(
      { slug },
      { name, slug, color: color || '#a23b6c' },
      { upsert: true, new: true }
    );
    return NextResponse.json(tag, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Failed' }, { status: 500 });
  }
}
