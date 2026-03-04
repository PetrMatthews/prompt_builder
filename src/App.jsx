import { useState, useMemo } from 'react';
import { usePrompts } from './hooks/usePrompts';
import { PromptCard } from './components/PromptCard';
import { PromptForm } from './components/PromptForm';
import { CategoryFilter } from './components/CategoryFilter';
import { SearchBar } from './components/SearchBar';
import './App.css';

function App() {
  const {
    prompts,
    allPrompts,
    categories,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    addPrompt,
    updatePrompt,
    deletePrompt,
  } = usePrompts();

  const [showForm, setShowForm] = useState(false);
  const [editingPrompt, setEditingPrompt] = useState(null);

  const promptCounts = useMemo(() => {
    const counts = { total: allPrompts.length };
    categories.forEach((cat) => {
      counts[cat.id] = allPrompts.filter((p) => p.categoryId === cat.id).length;
    });
    return counts;
  }, [allPrompts, categories]);

  const handleSubmit = (promptData) => {
    if (editingPrompt) {
      updatePrompt(editingPrompt.id, promptData);
    } else {
      addPrompt(promptData);
    }
    setShowForm(false);
    setEditingPrompt(null);
  };

  const handleEdit = (prompt) => {
    setEditingPrompt(prompt);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Opravdu chcete smazat tento prompt?')) {
      deletePrompt(id);
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingPrompt(null);
  };

  const getCategoryById = (id) => categories.find((c) => c.id === id);

  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <h1>📝 Prompt Builder</h1>
          <p>Organizujte a spravujte své prompty na jednom místě</p>
        </div>
      </header>

      <main className="main">
        <div className="toolbar">
          <SearchBar value={searchQuery} onChange={setSearchQuery} />
          <button className="btn btn-primary" onClick={() => setShowForm(true)}>
            + Nový prompt
          </button>
        </div>

        <CategoryFilter
          categories={categories}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          promptCounts={promptCounts}
        />

        {prompts.length === 0 ? (
          <div className="empty-state">
            {searchQuery || selectedCategory ? (
              <>
                <p>Žádné prompty neodpovídají vašemu hledání.</p>
                <button
                  className="btn btn-secondary"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory(null);
                  }}
                >
                  Vymazat filtry
                </button>
              </>
            ) : (
              <>
                <p>Zatím nemáte žádné prompty.</p>
                <button className="btn btn-primary" onClick={() => setShowForm(true)}>
                  Vytvořit první prompt
                </button>
              </>
            )}
          </div>
        ) : (
          <div className="prompts-grid">
            {prompts.map((prompt) => (
              <PromptCard
                key={prompt.id}
                prompt={prompt}
                category={getCategoryById(prompt.categoryId)}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}
      </main>

      {showForm && (
        <PromptForm
          categories={categories}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
          editingPrompt={editingPrompt}
        />
      )}
    </div>
  );
}

export default App;
