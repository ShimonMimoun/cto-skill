import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const q = searchParams.get('q');
  
  // Implémentation de mock pour l'API de recherche.
  // Vous récupérerez ici la liste des skills dans votre BDD MongoDB qui correspondent à la recherche "q".
  
  const mockSkills = {
    skills: [
      {
        id: "cto-hub-example",
        name: "Cto Hub Example Skill",
        installs: 1024,
        source: "cto-hub/community" 
      }
    ].filter(s => !q || s.name.toLowerCase().includes(q.toLowerCase()))
  };

  return NextResponse.json(mockSkills);
}
