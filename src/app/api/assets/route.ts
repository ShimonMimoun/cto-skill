import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Asset from '@/lib/models/Asset';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/authOptions';

export async function GET(req: NextRequest) {
  try {
    await dbConnect();
    const { searchParams } = new URL(req.url);
    const category = searchParams.get('category');
    const search = searchParams.get('search');
    const sort = searchParams.get('sort') || 'newest';
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '12');
    const tags = searchParams.get('tags');
    const featured = searchParams.get('featured');
    const verified = searchParams.get('verified');

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const query: Record<string, any> = { status: 'published' };

    if (category) query.category = category;
    if (featured === 'true') query.featured = true;
    if (verified === 'true') query.verified = true;
    if (tags) query.tags = { $in: tags.split(',') };

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }

    const sortMap: Record<string, any> = {
      newest: { createdAt: -1 },
      popular: { likes: -1 },
      downloads: { downloads: -1 },
      trending: { views: -1, likes: -1 },
    };

    const sortObj = sortMap[sort] || sortMap.newest;
    const skip = (page - 1) * limit;
    const total = await Asset.countDocuments(query);
    const assets = await Asset.find(query)
      .sort(sortObj as any)
      .skip(skip)
      .limit(limit)
      .populate('author', 'name image github')
      .populate('tags', 'name slug color')
      .lean();

    return NextResponse.json({
      data: assets,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    });
  } catch (error) {
    console.error('Assets GET error:', error);
    return NextResponse.json({ error: 'Failed to fetch assets' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user || !(session.user as any).id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await dbConnect();
    const body = await req.json();
    body.author = (session.user as any).id;
    
    const asset = await Asset.create(body);
    return NextResponse.json(asset, { status: 201 });
  } catch (error: any) {
    console.error('Assets POST error:', error);
    return NextResponse.json({ error: error.message || 'Failed to create asset' }, { status: 500 });
  }
}
