import { useState } from 'react';

export function PromptCard({ prompt, category, onEdit, onDelete, onCopy }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(prompt.content);
    setCopied(true);
    onCopy?.();
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="prompt-card">
      <div className="prompt-card-header">
        <span
          className="category-badge"
          style={{ backgroundColor: category?.color || '#6B7280' }}
        >
          {category?.name || 'Bez kategorie'}
        </span>
        <div className="prompt-card-actions">
          <button onClick={handleCopy} className="btn-icon" title="Kopírovat">
            {copied ? '✓' : '📋'}
          </button>
          <button onClick={() => onEdit(prompt)} className="btn-icon" title="Upravit">
            ✏️
          </button>
          <button onClick={() => onDelete(prompt.id)} className="btn-icon btn-delete" title="Smazat">
            🗑️
          </button>
        </div>
      </div>
      <h3 className="prompt-card-title">{prompt.title}</h3>
      <p className="prompt-card-content">{prompt.content}</p>
      <div className="prompt-card-footer">
        <span className="prompt-date">
          {new Date(prompt.updatedAt).toLocaleDateString('cs-CZ')}
        </span>
      </div>
    </div>
  );
}
