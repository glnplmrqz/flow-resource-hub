import { useMemo } from 'react';
import { FolderOpen, Search, X } from 'lucide-react';
import ResourceCard from './ResourceCard';

export default function DirectoryView({
  resources,
  categories,
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  searchInputRef,
}) {

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return resources.filter((item) => {
      const matchesCat =
        selectedCategory === 'All' || item.category === selectedCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.domain.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    });
  }, [resources, searchQuery, selectedCategory]);

  return (
    <section>
      <div className="mb-4 pb-2">
        <h1
          className="fh-directory-title fw-bold mb-2 text-center"
        >
          Every tool you need, in one place.
        </h1>
        <p
          className="fh-directory-lead mb-4 text-center mx-auto"
        >
          A fast, searchable directory of essential websites for students, developers,
          designers, and researchers.
        </p>

        <div className="fh-search-wrap mb-3 mx-auto">
          <Search size={17} className="fh-search-icon" aria-hidden="true" />
          <input
            ref={searchInputRef}
            type="search"
            className="fh-search-input"
            placeholder="Search tools, domains, or categories..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            aria-label="Search resources"
          />
          <div className="fh-search-actions">
            {searchQuery ? (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
                className="fh-clear-search"
              >
                <X size={16} />
              </button>
            ) : (
              <kbd className="fh-kbd d-none d-sm-inline-block">/</kbd>
            )}
          </div>
        </div>

        <div
          className="d-flex flex-wrap justify-content-center align-items-center gap-2"
          role="group"
          aria-label="Filter by category"
        >
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={`fh-pill ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => onCategoryChange(category)}
              aria-pressed={selectedCategory === category}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className="d-flex align-items-center justify-content-between mb-3">
        <p className="fh-results-count small mb-0">
          {selectedCategory === 'All' && !searchQuery ? (
            <>
              <strong className='fh-ink'>{resources.length}</strong> Resources Available
            </>
          ) : (
            <>
              Showing <strong className="fh-ink">{filtered.length}</strong> of{' '}
              {resources.length} resources
            </>
          )}
        </p>
        {(searchQuery || selectedCategory !== 'All') && (
          <button
            type="button"
            className="fh-reset-filters btn btn-link btn-sm p-0 text-decoration-none"
            onClick={() => {
              onSearchChange('');
              onCategoryChange('All');
            }}
          >
            Reset filters
          </button>
        )}
      </div>

      {filtered.length > 0 ? (
        <div className="row g-3 g-lg-4">
          {filtered.map((resource) => (
            <div key={resource.id} className="col-12 col-md-6 col-xl-4">
              <ResourceCard
                resource={resource}
              />
            </div>
          ))}
        </div>
      ) : (
        <div className="fh-panel text-center py-5">
          <FolderOpen size={36} className="fh-muted mb-3" />
          <h2 className="h5 fw-bold mb-1">No matching resources</h2>
          <p className="fh-muted small mb-3">
            Try another keyword or clear the active category filter.
          </p>
          <button
            type="button"
            className="fh-secondary-btn"
            onClick={() => {
              onSearchChange('');
              onCategoryChange('All');
            }}
          >
            Clear filters
          </button>
        </div>
      )}
    </section>
  );
}