const STORAGE_KEY = 'prompt_builder_data';

const DEFAULT_CATEGORIES = [
  { id: 'design', name: 'Design', color: '#8B5CF6' },
  { id: 'ui-components', name: 'UI Komponenty', color: '#3B82F6' },
  { id: 'code', name: 'Kód', color: '#10B981' },
  { id: 'copywriting', name: 'Copywriting', color: '#F59E0B' },
  { id: 'general', name: 'Obecné', color: '#6B7280' },
];

export function loadData() {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    return JSON.parse(stored);
  }
  return {
    prompts: [],
    categories: DEFAULT_CATEGORIES,
  };
}

export function saveData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}
