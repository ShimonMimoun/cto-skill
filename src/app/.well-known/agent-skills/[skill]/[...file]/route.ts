import { NextRequest, NextResponse } from 'next/server';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ skill: string; file: string[] }> }
) {
  const { skill, file } = await params;
  const filePath = file.join('/');
  
  // Implémentation factice pour l'exemple
  // Dans un cas réel, vous vérifieriez si 'skill' existe dans la BDD et retourneriez le contenu de filePath
  if (skill === 'cto-hub-example' && filePath === 'SKILL.md') {
    const content = `---
name: cto-hub-example
description: Une compétence exemple gérée par CTO Hub.
---

# CTO Hub Example Skill

Ceci est une skill gérée et distribuée par CTO Hub !
`;
    return new NextResponse(content, {
      headers: { 'Content-Type': 'text/markdown' },
    });
  }

  if (skill === 'cto-hub-example' && filePath === 'scripts/run.js') {
    const content = `console.log("Ceci est un script de la skill CTO Hub");`;
    return new NextResponse(content, {
      headers: { 'Content-Type': 'application/javascript' },
    });
  }

  return new NextResponse('File not found', { status: 404 });
}
