import { ExternalLink } from 'lucide-react';
import SiteLogo from './SiteLogo';

export default function ResourceCard({ resource }) {
  return (
    <article className="fh-card">
      <div className="d-flex align-items-start gap-3 mb-3">
        <div className="d-flex align-items-center gap-3 flex-grow-1" style={{minWidth: 0}}>
          <SiteLogo name={resource.name} domain={resource.domain} />
          <div className="flex-grow-1" style={{minWidth: 0}}>
            <h3
              className="fh-resource-name h6 mb-0 fw-bold text-truncate"
              title={resource.name}
            >
              {resource.name}
            </h3>
            <span
              className="fh-resource-domain small text-truncate d-block"
            >
              {resource.domain}
            </span>
          </div>
        </div>
      </div>

      <p className="fh-resource-description small mb-3 flex-grow-1">
        {resource.description}
      </p>

      <div className="fh-resource-footer d-flex align-items-center justify-content-between gap-2 pt-2 border-top">
        <span className="fh-category-badge">{resource.category}</span>
        <a
          href={resource.url}
          target="_blank"
          rel="noopener noreferrer"
          className="fh-open-btn"
          aria-label={`Open ${resource.name} in a new tab`}
        >
          Open site
          <ExternalLink size={14} aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}
