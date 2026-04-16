import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Asset from '@/lib/models/Asset';
import Comment from '@/lib/models/Comment';

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    await dbConnect();
    const { slug } = await params;
    const asset = await Asset.findOne({ slug, status: 'published' })
      .populate('author', 'name image github bio')
      .populate('tags', 'name slug color')
      .lean();

    if (!asset) {
      return NextResponse.json({ error: 'Asset not found' }, { status: 404 });
    }

    // Increment views
    await Asset.findByIdAndUpdate((asset as { _id: string })._id, { $inc: { views: 1 } });

    const comments = await Comment.find({ asset: (asset as { _id: string })._id, parentComment: null })
      .populate('author', 'name image')
      .sort({ createdAt: -1 })
      .lean();

    return NextResponse.json({ asset, comments });
  } catch (error) {
    console.error('Asset GET error:', error);
    return NextResponse.json({ error: 'Failed to fetch asset' }, { status: 500 });
  }
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    await dbConnect();
    const { slug } = await params;
    const body = await req.json();
    const asset = await Asset.findOneAndUpdate(
      { slug },
      { $set: body },
      { new: true }
    );
    if (!asset) return NextResponse.json({ error: 'Not found' }, { status: 404 });
    return NextResponse.json(asset);
  } catch (error) {
    console.error('Asset PATCH error:', error);
    return NextResponse.json({ error: 'Failed to update asset' }, { status: 500 });
  }
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    await dbConnect();
    const { slug } = await params;
    await Asset.findOneAndDelete({ slug });
    return NextResponse.json({ message: 'Deleted successfully' });
  } catch (error) {
    console.error('Asset DELETE error:', error);
    return NextResponse.json({ error: 'Failed to delete asset' }, { status: 500 });
  }
}
