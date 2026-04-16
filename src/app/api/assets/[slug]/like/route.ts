import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/authOptions';
import dbConnect from '@/lib/db';
import Asset from '@/lib/models/Asset';

export async function POST(
  _req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await dbConnect();
    const { slug } = await params;
    const userId = (session.user as { id?: string }).id;

    const asset = await Asset.findOne({ slug });
    if (!asset) return NextResponse.json({ error: 'Not found' }, { status: 404 });

    const hasLiked = asset.likedBy.includes(userId);

    if (hasLiked) {
      await Asset.findByIdAndUpdate(asset._id, {
        $pull: { likedBy: userId },
        $inc: { likes: -1 },
      });
      return NextResponse.json({ liked: false });
    } else {
      await Asset.findByIdAndUpdate(asset._id, {
        $addToSet: { likedBy: userId },
        $inc: { likes: 1 },
      });
      return NextResponse.json({ liked: true });
    }
  } catch (error) {
    console.error('Like error:', error);
    return NextResponse.json({ error: 'Failed to like asset' }, { status: 500 });
  }
}
