export function CategoryFilter({
  categories,
  selectedCategory,
  onSelectCategory,
  promptCounts,
}) {
  return (
    <div className="category-filter">
      <button
        className={`category-btn ${!selectedCategory ? 'active' : ''}`}
        onClick={() => onSelectCategory(null)}
      >
        Všechny
        <span className="count">{promptCounts.total}</span>
      </button>
      {categories.map((category) => (
        <button
          key={category.id}
          className={`category-btn ${selectedCategory === category.id ? 'active' : ''}`}
          onClick={() => onSelectCategory(category.id)}
          style={{
            '--category-color': category.color,
          }}
        >
          <span
            className="category-dot"
            style={{ backgroundColor: category.color }}
          />
          {category.name}
          <span className="count">{promptCounts[category.id] || 0}</span>
        </button>
      ))}
    </div>
  );
}
