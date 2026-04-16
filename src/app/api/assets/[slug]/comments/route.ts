import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Comment from '@/lib/models/Comment';
import Asset from '@/lib/models/Asset';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/authOptions';

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    await dbConnect();
    const { slug } = await params;
    const asset = await Asset.findOne({ slug });
    if (!asset) return NextResponse.json({ error: 'Not found' }, { status: 404 });

    const comments = await Comment.find({ asset: asset._id, parentComment: null })
      .populate('author', 'name image')
      .sort({ createdAt: -1 })
      .lean();

    return NextResponse.json({ comments });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Failed' }, { status: 500 });
  }
}

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    await dbConnect();
    const { slug } = await params;
    const { content, parentComment } = await req.json();
    const asset = await Asset.findOne({ slug });
    if (!asset) return NextResponse.json({ error: 'Not found' }, { status: 404 });

    const userId = (session.user as { id?: string }).id;
    const comment = await Comment.create({
      asset: asset._id,
      author: userId,
      content,
      parentComment: parentComment || null,
    });

    await comment.populate('author', 'name image');
    return NextResponse.json(comment, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Failed' }, { status: 500 });
  }
}
