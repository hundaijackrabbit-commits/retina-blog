'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';

const sourceGroups = [
  'Research literature',
  'Clinical trial registry',
  'Regulatory & guidance',
  'Standards & technical records',
  'Manufacturer material',
  'Other source',
];

export default function ResearchLibrary({ entries }) {
  const [query, setQuery] = useState('');
  const [sourceGroup, setSourceGroup] = useState('All source types');
  const [topic, setTopic] = useState('All topics');
  const [year, setYear] = useState('All years');
  const [studyType, setStudyType] = useState('All study types');
  const [sortOrder, setSortOrder] = useState('Newest first');

  const topics = useMemo(
    () => [...new Set(entries.flatMap(entry => entry.articles.map(article => article.category)).filter(Boolean))].sort(),
    [entries]
  );
  const years = useMemo(
    () => [...new Set(entries.map(entry => entry.year).filter(Boolean))].sort((a, b) => Number(b) - Number(a)),
    [entries]
  );
  const studyTypes = useMemo(
    () => [...new Set(entries.map(entry => entry.studyType).filter(Boolean))].sort(),
    [entries]
  );

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    return entries.filter(entry => {
      const searchable = [
        entry.title, entry.publisher, entry.year, entry.doi, entry.pmid,
        entry.studyType, entry.sourceGroup,
        ...entry.articles.flatMap(article => [article.title, article.category]),
      ].join(' ').toLowerCase();
      return (!term || searchable.includes(term))
        && (sourceGroup === 'All source types' || entry.sourceGroup === sourceGroup)
        && (topic === 'All topics' || entry.articles.some(article => article.category === topic))
        && (year === 'All years' || entry.year === year)
        && (studyType === 'All study types' || entry.studyType === studyType);
    });
  }, [entries, query, sourceGroup, topic, year, studyType]);

  const sortedEntries = useMemo(() => {
    const result = [...filtered];
    if (sortOrder === 'Most cited') result.sort((a, b) => b.articles.length - a.articles.length || a.title.localeCompare(b.title));
    else if (sortOrder === 'A–Z') result.sort((a, b) => a.title.localeCompare(b.title));
    else if (sortOrder === 'Oldest first') result.sort((a, b) => Number(a.year || 9999) - Number(b.year || 9999) || a.title.localeCompare(b.title));
    else result.sort((a, b) => Number(b.year || 0) - Number(a.year || 0) || a.title.localeCompare(b.title));
    return result;
  }, [filtered, sortOrder]);

  const literatureCount = entries.filter(entry => entry.sourceGroup === 'Research literature').length;
  const trialCount = entries.filter(entry => entry.sourceGroup === 'Clinical trial registry').length;
  const regulatoryCount = entries.filter(entry => entry.sourceGroup === 'Regulatory & guidance').length;

  return (
    <main className="research-library-page">
      <section className="research-library-hero">
        <div className="eyebrow">RETINA.BLOG / RESEARCH LIBRARY</div>
        <h1>Follow the <em>evidence.</em></h1>
        <p>A searchable index of the literature, clinical-trial records, regulatory sources and technical standards cited across Retina.blog.</p>
        <div className="research-library-stats" aria-label="Library overview">
          <div><strong>{entries.length}</strong><span>indexed sources</span></div>
          <div><strong>{literatureCount}</strong><span>literature records</span></div>
          <div><strong>{trialCount}</strong><span>trial registries</span></div>
          <div><strong>{regulatoryCount}</strong><span>regulatory sources</span></div>
        </div>
      </section>

      <section className="research-library-content" aria-labelledby="library-index-title">
        <div className="section-heading">
          <div>
            <div className="section-kicker"><span>01</span> SOURCE INDEX</div>
            <h2 id="library-index-title">Explore the records.</h2>
          </div>
          <p>Search by paper title, authoring organization, DOI, PMID, topic or source type.</p>
        </div>

        <div className="research-library-filters">
          <label className="research-search">
            <span>Search the library</span>
            <input value={query} onChange={event => setQuery(event.target.value)} type="search" placeholder="Try OCTA, diabetic retinopathy, DOI…" />
          </label>
          <label>
            <span>Source type</span>
            <select value={sourceGroup} onChange={event => setSourceGroup(event.target.value)}>
              <option>All source types</option>
              {sourceGroups.map(group => <option key={group}>{group}</option>)}
            </select>
          </label>
          <label>
            <span>Topic</span>
            <select value={topic} onChange={event => setTopic(event.target.value)}>
              <option>All topics</option>
              {topics.map(item => <option key={item}>{item}</option>)}
            </select>
          </label>
          <label>
            <span>Publication year</span>
            <select value={year} onChange={event => setYear(event.target.value)}>
              <option>All years</option>
              {years.map(item => <option key={item}>{item}</option>)}
            </select>
          </label>
          <label>
            <span>Study / record type</span>
            <select value={studyType} onChange={event => setStudyType(event.target.value)}>
              <option>All study types</option>
              {studyTypes.map(item => <option key={item}>{item}</option>)}
            </select>
          </label>
          <label>
            <span>Sort records</span>
            <select value={sortOrder} onChange={event => setSortOrder(event.target.value)}>
              <option>Newest first</option>
              <option>Oldest first</option>
              <option>Most cited</option>
              <option>A–Z</option>
            </select>
          </label>
        </div>

        <div className="research-library-results" aria-live="polite">
          <span>{filtered.length} {filtered.length === 1 ? 'record' : 'records'} found</span>
          {(query || sourceGroup !== 'All source types' || topic !== 'All topics' || year !== 'All years' || studyType !== 'All study types') && (
            <button type="button" onClick={() => { setQuery(''); setSourceGroup('All source types'); setTopic('All topics'); setYear('All years'); setStudyType('All study types'); setSortOrder('Newest first'); }}>Clear filters</button>
          )}
        </div>

        {filtered.length ? (
          <ol className="research-record-list">
            {sortedEntries.map(entry => (
              <li className="research-record" key={entry.id}>
                <div className="research-record-topline">
                  <span>{entry.sourceGroup}</span>
                  {entry.year && <time>{entry.year}</time>}
                </div>
                <h3><a href={entry.url} target="_blank" rel="noreferrer">{entry.title}</a></h3>
                <p className="research-record-publisher">{entry.publisher} · {entry.studyType}</p>
                <div className="research-record-identifiers">
                  {entry.doi && <a href={`https://doi.org/${entry.doi}`} target="_blank" rel="noreferrer">DOI: {entry.doi}</a>}
                  {entry.pmid && <a href={`https://pubmed.ncbi.nlm.nih.gov/${entry.pmid}/`} target="_blank" rel="noreferrer">PMID: {entry.pmid}</a>}
                  <a href={entry.url} target="_blank" rel="noreferrer">Open source record ↗</a>
                </div>
                <div className="research-record-articles">
                  <span>Cited in {entry.articles.length} {entry.articles.length === 1 ? 'article' : 'articles'}</span>
                  {entry.articles.map(article => <Link key={article.slug} href={`/article/${article.slug}`}>{article.title}</Link>)}
                </div>
              </li>
            ))}
          </ol>
        ) : (
          <div className="research-library-empty">
            <h3>No matching records.</h3>
            <p>Try a broader search or clear one of the filters.</p>
          </div>
        )}
      </section>

      <section className="research-library-method">
        <div className="eyebrow">HOW TO USE THIS LIBRARY</div>
        <h2>Trace every claim back to its source.</h2>
        <p>Records are indexed from references attached to Retina.blog articles. A listing means the source is cited by an article; it is not an independent endorsement of the source or a guarantee that its findings apply to every clinical setting. Study descriptions are reproduced from the editorial reference record and should be checked against the original publication.</p>
        <Link href="/editorial-standards">Read our evidence and editorial standards →</Link>
      </section>
    </main>
  );
}
