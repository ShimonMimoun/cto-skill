import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Asset from '@/lib/models/Asset';

export async function GET(_req: NextRequest) {
  try {
    await dbConnect();
    const [totalAssets, totalByCategory, topAssets] = await Promise.all([
      Asset.countDocuments({ status: 'published' }),
      Asset.aggregate([
        { $match: { status: 'published' } },
        { $group: { _id: '$category', count: { $sum: 1 } } },
      ]),
      Asset.find({ status: 'published' })
        .sort({ likes: -1 })
        .limit(5)
        .populate('author', 'name image')
        .lean(),
    ]);

    return NextResponse.json({ totalAssets, totalByCategory, topAssets });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Failed' }, { status: 500 });
  }
}
