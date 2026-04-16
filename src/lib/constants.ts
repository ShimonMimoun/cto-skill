import { CategoryMeta } from '@/types';

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'hooks',
    label: 'Hooks',
    description: 'Lifecycle hooks that execute at key moments in the AI agent workflow',
    icon: '🪝',
    color: '#a78bfa',
    gradient: 'from-violet-500 to-purple-600',
  },
  {
    id: 'steering',
    label: 'Steering Files',
    description: 'Instruction files that guide AI behavior, context, and decision-making',
    icon: '🧭',
    color: '#34d399',
    gradient: 'from-emerald-500 to-teal-600',
  },
  {
    id: 'mcp',
    label: 'MCP Servers',
    description: 'Model Context Protocol servers that extend AI with external tools and APIs',
    icon: '🔌',
    color: '#60a5fa',
    gradient: 'from-blue-500 to-indigo-600',
  },
  {
    id: 'powers',
    label: 'Powers',
    description: 'Reusable task automation and capability definitions for your AI agent',
    icon: '⚡',
    color: '#fbbf24',
    gradient: 'from-amber-500 to-orange-600',
  },
  {
    id: 'agents',
    label: 'Agents',
    description: 'Pre-built autonomous agents ready for deployment in your workflow',
    icon: '🤖',
    color: '#f87171',
    gradient: 'from-red-500 to-rose-600',
  },
  {
    id: 'specs',
    label: 'Specs',
    description: 'Specification documents that define requirements for AI-driven features',
    icon: '📋',
    color: '#4ade80',
    gradient: 'from-green-500 to-emerald-600',
  },
];

export const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest' },
  { value: 'popular', label: 'Most Liked' },
  { value: 'downloads', label: 'Most Downloaded' },
  { value: 'trending', label: 'Trending' },
];

export const LANGUAGES = [
  'TypeScript', 'JavaScript', 'Python', 'JSON', 'YAML', 'Markdown', 'Shell', 'Go', 'Rust',
];
