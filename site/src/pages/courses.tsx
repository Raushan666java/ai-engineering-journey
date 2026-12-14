import React from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import {categories, courses, coursesByCategory} from '../data/courses';
import {courseSizes, corpusSize} from '../data/chapter-counts';

export default function Courses(): React.JSX.Element {
  const [query, setQuery] = React.useState('');
  const [categoryFilter, setCategoryFilter] = React.useState('');
  const terms = query.trim().toLowerCase().split(/\s+/);
  const grouped = coursesByCategory()
    .filter(({category}) => !categoryFilter || category === categoryFilter)
    .map(({category, items}) => ({
      category,
      items: items.filter(({name, slug}) => {
        const searchable = `${name} ${slug} ${category}`.toLowerCase();
        return terms.every((term) => searchable.includes(term));
      }),
    }))
    .filter(({items}) => items.length > 0);
  const resultCount = grouped.reduce((count, {items}) => count + items.length, 0);
  return (
    <Layout
      title="All Courses"
      description={`All ${courses.length} courses and ${corpusSize.chapters.toLocaleString('en-US')} chapters in the AI Engineering Journey`}>
      <main style={{maxWidth: 1200, margin: '0 auto', padding: '2rem 1rem'}}>
        <h1 style={{textAlign: 'center', marginBottom: '0.5rem'}}>All Courses</h1>
        <p className="course-page-subtitle">
          {corpusSize.chapters.toLocaleString('en-US')} chapters across{' '}
          {courses.length} courses in {categories.length} categories.
        </p>
        <div className="course-filters">
          <label>
            Search courses
            <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} />
          </label>
          <label>
            Category
            <select value={categoryFilter} onChange={(event) => setCategoryFilter(event.target.value)}>
              <option value="">All categories</option>
              {categories.map((category) => <option key={category}>{category}</option>)}
            </select>
          </label>
          <button
            type="button"
            className="button button--secondary"
            disabled={!query && !categoryFilter}
            onClick={() => {
              setQuery('');
              setCategoryFilter('');
            }}>
            Clear filters
          </button>
        </div>
        <p role="status">
          {resultCount === 0 ? 'No courses match your filters.' : `${resultCount} of ${courses.length} courses`}
        </p>
        {grouped.map(({category, items}) => (
          <section key={category} className="course-section">
            <h2 className="course-category-title">
              {category} <span className="course-category-count">{items.length}</span>
            </h2>
            <div className="course-grid">
              {items.map((course) => {
                const size = courseSizes[course.slug];
                return (
                  <Link
                    key={course.slug}
                    to={`/${course.slug}`}
                    className="course-card"
                    title={
                      size
                        ? `${size.chapters} chapters, about ${Math.round(size.words / 250).toLocaleString('en-US')} minutes of reading`
                        : course.name
                    }>
                    <span className="course-card-name">{course.name}</span>
                    {size ? (
                      <span className="course-card-meta">
                        {size.chapters} chapters
                      </span>
                    ) : null}
                  </Link>
                );
              })}
            </div>
          </section>
        ))}
      </main>
    </Layout>
  );
}
