import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  // Ici vous pouvez logguer la requête dans MongoDB (installations, recherches, désinstallations de skills) 
  // Les params sont du type: ?event=install&skills=cto-hub-example&source=...
  
  const event = request.nextUrl.searchParams.get('event');
  if (event) {
    console.log('[Telemetry Endpoint] Event triggered:', event, Object.fromEntries(request.nextUrl.searchParams.entries()));
  }

  return NextResponse.json({ ok: true });
}
