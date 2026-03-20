import toolsData from '@/data/tools.json';
import categoriesData from '@/data/categories.json';
import professionsData from '@/data/professions.json';
import comparisonsData from '@/data/comparisons.json';

export interface Tool {
  id: string;
  name: string;
  tagline: string;
  description: string;
  category: string;
  subcategory: string;
  pricing: {
    free_tier: boolean;
    starting_price: string;
    pricing_model: string;
  };
  features: string[];
  pros: string[];
  cons: string[];
  use_cases: string[];
  best_for: string[];
  website: string;
  alternatives: string[];
  rating: number;
  year_launched: number;
  company: string;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  icon_emoji: string;
  tool_count: number;
}

export interface Profession {
  id: string;
  name: string;
  description: string;
  recommended_tool_ids: string[];
}

export interface Comparison {
  tool_a_id: string;
  tool_b_id: string;
  comparison_summary: string;
}

export const tools: Tool[] = toolsData as Tool[];
export const categories: Category[] = categoriesData as Category[];
export const professions: Profession[] = professionsData as Profession[];
export const comparisons: Comparison[] = comparisonsData as Comparison[];

export function getToolById(id: string): Tool | undefined {
  return tools.find(t => t.id === id);
}

export function getToolsByCategory(categoryId: string): Tool[] {
  const cat = categories.find(c => c.id === categoryId);
  if (!cat) return [];
  return tools.filter(t => t.category === cat.name);
}

export function getToolsByIds(ids: string[]): Tool[] {
  return ids.map(id => getToolById(id)).filter((t): t is Tool => t !== undefined);
}

export function getAllComparisonPairs(): { toolA: Tool; toolB: Tool; summary: string }[] {
  return comparisons
    .map(c => {
      const toolA = getToolById(c.tool_a_id);
      const toolB = getToolById(c.tool_b_id);
      if (!toolA || !toolB) return null;
      return { toolA, toolB, summary: c.comparison_summary };
    })
    .filter((x): x is { toolA: Tool; toolB: Tool; summary: string } => x !== null);
}

export function generateAllComparisons(): { toolA: Tool; toolB: Tool }[] {
  const pairs: { toolA: Tool; toolB: Tool }[] = [];
  const categoryGroups: Record<string, Tool[]> = {};
  
  for (const tool of tools) {
    if (!categoryGroups[tool.category]) categoryGroups[tool.category] = [];
    categoryGroups[tool.category].push(tool);
  }
  
  for (const category of Object.keys(categoryGroups)) {
    const catTools = categoryGroups[category];
    for (let i = 0; i < catTools.length; i++) {
      for (let j = i + 1; j < catTools.length; j++) {
        pairs.push({ toolA: catTools[i], toolB: catTools[j] });
      }
    }
  }
  
  return pairs;
}

export function getAlternatives(toolId: string): Tool[] {
  const tool = getToolById(toolId);
  if (!tool) return [];
  return getToolsByIds(tool.alternatives);
}
