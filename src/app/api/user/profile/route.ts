import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/authOptions';
import dbConnect from '@/lib/db';
import Asset from '@/lib/models/Asset';
import User from '@/lib/models/User';

export async function GET(_req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await dbConnect();
    const userId = (session.user as any).id;

    const user = await User.findById(userId);
    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    const [assets, likedAssets] = await Promise.all([
      Asset.find({ author: userId }).sort({ createdAt: -1 }).lean(),
      Asset.find({ likedBy: userId }).populate('author', 'name image github').sort({ createdAt: -1 }).lean(),
    ]);

    return NextResponse.json({ assets, likedAssets });
  } catch (error) {
    console.error('Profile GET error:', error);
    return NextResponse.json({ error: 'Failed to fetch profile' }, { status: 500 });
  }
}
