import type { Item } from '../backend';

export function filterBySearch(items: Item[], query: string): Item[] {
  if (!query.trim()) return items;
  
  const normalized = query.toLowerCase().trim();
  return items.filter((item) =>
    item.name.toLowerCase().includes(normalized) ||
    item.description.toLowerCase().includes(normalized) ||
    item.category.toLowerCase().includes(normalized)
  );
}

export function filterByCategory(items: Item[], category: string): Item[] {
  if (category === 'all') return items;
  return items.filter((item) => item.category.toLowerCase() === category.toLowerCase());
}

export function getUniqueCategories(items: Item[]): string[] {
  const categories = new Set(items.map((item) => item.category.toLowerCase()));
  return Array.from(categories).sort();
}

