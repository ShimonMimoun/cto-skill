import { NextRequest, NextResponse } from 'next/server';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ owner: string; repo: string; slug: string }> }
) {
  const { owner, repo, slug } = await params;

  // Implémentation du backend de téléchargement
  // Dans votre plateforme, récupérez les données du skill via "slug" ou "owner/repo" depuis MongoDB.
  
  if (slug === 'cto-hub-example' || repo === 'community') {
    return NextResponse.json({
      hash: "mocked-hash-1234",
      files: [
        {
          path: "SKILL.md",
          contents: "---\nname: cto-hub-example\ndescription: Fait par CTO Hub\n---\n\n# Hello CTO Hub!\n"
        }
      ]
    });
  }

  return new NextResponse('Skill not found', { status: 404 });
}
