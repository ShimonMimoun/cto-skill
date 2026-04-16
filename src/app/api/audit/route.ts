import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const skillsParam = searchParams.get('skills') || '';
  const skills = skillsParam.split(',').filter(Boolean);

  // Return a safe status by default for all requested skills
  const auditData: Record<string, any> = {};
  
  for (const slug of skills) {
    auditData[slug] = {
      risk: 'safe',
      alerts: 0,
      score: 100,
      analyzedAt: new Date().toISOString()
    };
  }

  return NextResponse.json(auditData);
}
