import { useMemo } from 'react';
import ResourceCard from './ResourceCard';

export default function CategoriesView({
  resources,
  categories,
}) 
{
  const groups = useMemo(
    () =>
      categories
        .filter((category) => category !== 'All')
        .map((category) => ({
          name: category,
          items: resources.filter((resource) => resource.category === category),
        })),
    [categories, resources]
  );

  return (
    <section>
      <div className="mb-4 pb-2 text-center">
        <h1 className="fh-page-title fw-bold mb-2">
          Categories
        </h1>
        <p className="fh-category-description mb-0 mx-auto">
          Browse all {resources.length} websites grouped systematically by discipline.
        </p>
      </div>

      <div className="d-flex flex-column gap-5">
        {groups.map(({ name, items }) => (
          <div key={name}>
            <div className="fh-category-heading d-flex align-items-center justify-content-between pb-2 mb-3 border-bottom">
              <h2 className="h5 fw-bold mb-0">{name}</h2>
              <span className="fh-category-badge">{items.length} tools</span>
            </div>
            <div className="row g-3 g-lg-4">
              {items.map((resource) => (
                <div key={resource.id} className="col-12 col-md-6 col-xl-4">
                  <ResourceCard
                    resource={resource}
                  />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}