import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import User from './models/User';
import Asset from './models/Asset';
import Tag from './models/Tag';
import { CATEGORIES } from './constants';

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/cto-hub';

const seedData = async () => {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect(MONGODB_URI);
    console.log('Connected.');

    console.log('Clearing database...');
    await User.deleteMany({});
    await Asset.deleteMany({});
    await Tag.deleteMany({});

    console.log('Creating Admin User...');
    const hashedPassword = await bcrypt.hash('password123', 12);
    const admin = await User.create({
      name: 'System Admin',
      email: 'admin@ctohub.dev',
      password: hashedPassword,
      role: 'admin',
      bio: 'Creator of CTO Hub',
    });

    console.log('Creating Tags...');
    const reactTag = await Tag.create({ name: 'React', slug: 'react', color: '#61dafb' });
    const aiTag = await Tag.create({ name: 'AI', slug: 'ai', color: '#8b5cf6' });
    const mcpTag = await Tag.create({ name: 'MCP', slug: 'mcp', color: '#a23b6c' });

    console.log('Creating Sample Assets...');

    const assetsToCreate = [
      {
        title: 'useAgentStream React Hook',
        slug: 'use-agent-stream-react-hook',
        description: 'A robust hook for managing streaming AI responses with built-in retry and state transitions.',
        category: 'hooks',
        tags: [reactTag._id, aiTag._id],
        author: admin._id,
        language: 'TypeScript',
        version: '1.2.0',
        content: `import { useState, useCallback } from 'react';

export function useAgentStream(endpoint: string) {
  const [messages, setMessages] = useState([]);
  const [isStreaming, setIsStreaming] = useState(false);

  const startStream = useCallback(async (prompt: string) => {
    setIsStreaming(true);
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt }),
      });
      // Handle standard readable stream...
    } catch(err) {
      console.error(err);
    } finally {
      setIsStreaming(false);
    }
  }, [endpoint]);

  return { messages, isStreaming, startStream };
}`,
        readme: '# useAgentStream\\n\\nA robust, production-ready React hook for AI stream handling.',
        requirements: ['React 18+', 'Fetch API'],
        featured: true,
        verified: true,
        likes: 120,
        views: 3500,
        downloads: 412,
        status: 'published',
      },
      {
        title: 'PostgreSQL MCP Server',
        slug: 'postgresql-mcp-server',
        description: 'Allow any AI Agent to run read-only queries against your internal analytical Postgres databases.',
        category: 'mcp',
        tags: [mcpTag._id],
        author: admin._id,
        language: 'Python',
        version: '2.0.1',
        content: `from mcp import MCPApp
from db import get_pg_connection

app = MCPApp()

@app.tool()
def run_ro_query(query: str):
    """Run a select query on the database"""
    if "drop" in query.lower() or "delete" in query.lower() or "update" in query.lower():
        return "Unauthorized"
    with get_pg_connection() as conn:
        return conn.execute(query).fetchall()

if __name__ == "__main__":
    app.run(port=8080)`,
        readme: '# Postgres MCP Server\\n\\nSafe external tool for AI agents.',
        requirements: ['Python 3.10+', 'mcp-sdk'],
        featured: true,
        verified: true,
        likes: 85,
        views: 2100,
        downloads: 156,
        status: 'published',
      },
      {
        title: 'Senior SWE Steering Profile',
        slug: 'senior-swe-steering-profile',
        description: 'System prompt instructions that force the model to behave like a 10x senior software engineer.',
        category: 'steering',
        tags: [aiTag._id],
        author: admin._id,
        language: 'Markdown',
        version: '1.0.0',
        content: `You are a Senior Principal Software Engineer at a top tier tech company.
Your traits:
1. You answer in code first if possible.
2. You assume the user is also a senior developer.
3. You ruthlessly point out security flaws and edge cases.
4. You hate boilerplate and prefer clean, elegant abstractions.`,
        featured: false,
        verified: true,
        likes: 45,
        views: 1200,
        downloads: 300,
        status: 'published',
      }
    ];

    for (const asset of assetsToCreate) {
      await Asset.create(asset);
    }

    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedData();
