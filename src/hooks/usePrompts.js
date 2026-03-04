import { useState, useEffect } from 'react';
import { loadData, saveData, generateId } from '../utils/storage';

export function usePrompts() {
  const [data, setData] = useState(() => loadData());
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(null);

  useEffect(() => {
    saveData(data);
  }, [data]);

  const addPrompt = (prompt) => {
    const newPrompt = {
      ...prompt,
      id: generateId(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setData((prev) => ({
      ...prev,
      prompts: [newPrompt, ...prev.prompts],
    }));
  };

  const updatePrompt = (id, updates) => {
    setData((prev) => ({
      ...prev,
      prompts: prev.prompts.map((p) =>
        p.id === id ? { ...p, ...updates, updatedAt: new Date().toISOString() } : p
      ),
    }));
  };

  const deletePrompt = (id) => {
    setData((prev) => ({
      ...prev,
      prompts: prev.prompts.filter((p) => p.id !== id),
    }));
  };

  const addCategory = (category) => {
    const newCategory = {
      ...category,
      id: generateId(),
    };
    setData((prev) => ({
      ...prev,
      categories: [...prev.categories, newCategory],
    }));
  };

  const deleteCategory = (id) => {
    setData((prev) => ({
      ...prev,
      categories: prev.categories.filter((c) => c.id !== id),
      prompts: prev.prompts.map((p) =>
        p.categoryId === id ? { ...p, categoryId: 'general' } : p
      ),
    }));
  };

  const filteredPrompts = data.prompts.filter((prompt) => {
    const matchesSearch =
      !searchQuery ||
      prompt.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prompt.content.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = !selectedCategory || prompt.categoryId === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return {
    prompts: filteredPrompts,
    allPrompts: data.prompts,
    categories: data.categories,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    addPrompt,
    updatePrompt,
    deletePrompt,
    addCategory,
    deleteCategory,
  };
}
