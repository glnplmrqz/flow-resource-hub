import { Keyboard } from 'lucide-react';

export default function AboutView({ totalCount, categoryCount }) {
  return (
    <section className="fh-about mx-auto text-center">
      <div className="mb-4">
        <h1 className="fh-page-title fw-bold mb-2">
          About Flow Resource Hub
        </h1>
        <p className="fh-about-copy mb-0">
          Flow Resource Hub keeps your everyday development, design, learning,
          and AI research websites in one calm, searchable index—so you stop
          hunting through scattered browser tabs.
        </p>
      </div>

      <div className="fh-panel mb-4">
        <div className="fh-muted fh-mono small mb-1">
          CURATED RESOURCES
        </div>
        <div className="fh-accent display-6 fw-bold">
          {totalCount}
        </div>
        <p className="fh-muted small mb-0 mt-1">
          Organized across {categoryCount} focused categories.
        </p>
      </div>

      <div className="fh-panel mb-4">
        <div className="d-flex align-items-center gap-2 mb-2">
          <Keyboard size={18} className="fh-accent" aria-hidden="true" />
          <h2 className="h6 fw-bold mb-0">Keyboard Shortcut</h2>
        </div>
        <p className="fh-muted small mb-0">
          Press <kbd className="fh-kbd">/</kbd> from anywhere in the app to jump straight to the
          Directory search bar.
        </p>
      </div>
    </section>
  );
}
