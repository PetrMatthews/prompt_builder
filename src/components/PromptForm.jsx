import { useState, useEffect } from 'react';

export function PromptForm({ categories, onSubmit, onCancel, editingPrompt }) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [categoryId, setCategoryId] = useState('general');

  useEffect(() => {
    if (editingPrompt) {
      setTitle(editingPrompt.title);
      setContent(editingPrompt.content);
      setCategoryId(editingPrompt.categoryId);
    } else {
      setTitle('');
      setContent('');
      setCategoryId('general');
    }
  }, [editingPrompt]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;

    onSubmit({
      title: title.trim(),
      content: content.trim(),
      categoryId,
    });

    setTitle('');
    setContent('');
    setCategoryId('general');
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>{editingPrompt ? 'Upravit prompt' : 'Nový prompt'}</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="title">Název</label>
            <input
              type="text"
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Zadejte název promptu"
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="category">Kategorie</label>
            <select
              id="category"
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
            >
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="content">Obsah promptu</label>
            <textarea
              id="content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Zadejte obsah promptu..."
              rows={8}
              required
            />
          </div>
          <div className="form-actions">
            <button type="button" onClick={onCancel} className="btn btn-secondary">
              Zrušit
            </button>
            <button type="submit" className="btn btn-primary">
              {editingPrompt ? 'Uložit změny' : 'Přidat prompt'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
