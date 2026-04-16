import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Asset from '@/lib/models/Asset';

export async function POST(
  _req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    await dbConnect();
    const { slug } = await params;
    await Asset.findOneAndUpdate({ slug }, { $inc: { copies: 1, downloads: 1 } });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Copy error:', error);
    return NextResponse.json({ error: 'Failed' }, { status: 500 });
  }
}
