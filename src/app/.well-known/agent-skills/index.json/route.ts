import { NextResponse } from 'next/server';

export async function GET() {
  // Dans un cas d'usage réel, vous pourriez récupérer ces données depuis MongoDB.
  // Exemple de format attendu par `npx skills`
  const wellKnownIndex = {
    skills: [
      {
        name: "cto-hub-example",
        description: "Une compétence exemple gérée par CTO Hub.",
        files: [
          "SKILL.md",     
          "scripts/run.js"
        ]
      }
    ]
  };

  return NextResponse.json(wellKnownIndex);
}
