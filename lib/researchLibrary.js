import { articles } from './content';

function classifySource(reference) {
  const type = (reference.type || '').toLowerCase();
  const publisher = (reference.publisher || '').toLowerCase();
  if (publisher.includes('clinicaltrials.gov') || type.includes('trial registry')) return 'Clinical trial registry';
  if (publisher.includes('food and drug administration') || publisher.includes('fda') || type.includes('regulatory')) return 'Regulatory & guidance';
  if (publisher.includes('dicom') || type.includes('standards committee') || type.includes('technical standard')) return 'Standards & technical records';
  if (type.includes('manufacturer') || publisher.includes('zeiss') || publisher.includes('notal vision')) return 'Manufacturer material';
  if (publisher.includes('pubmed') || publisher.includes('journal') || publisher.includes('science') || reference.doi || reference.pmid) return 'Research literature';
  return 'Other source';
}

export function getResearchLibraryEntries() {
  const indexed = new Map();

  for (const article of articles) {
    for (const reference of article.references || []) {
      if (!reference.title || !reference.url) continue;
      const identity = reference.doi
        ? `doi:${reference.doi.toLowerCase()}`
        : reference.pmid
          ? `pmid:${reference.pmid}`
          : `url:${reference.url.replace(/\/$/, '').toLowerCase()}`;

      const existing = indexed.get(identity);
      if (existing) {
        if (!existing.articles.some(item => item.slug === article.slug)) {
          existing.articles.push({ slug: article.slug, title: article.title, category: article.category });
        }
        existing.doi ||= reference.doi;
        existing.pmid ||= reference.pmid;
        existing.year ||= reference.year;
        existing.type ||= reference.type;
        continue;
      }

      indexed.set(identity, {
        id: identity,
        title: reference.title,
        publisher: reference.publisher || 'Source not specified',
        year: reference.year || '',
        doi: reference.doi || '',
        pmid: reference.pmid || '',
        url: reference.url,
        studyType: reference.type || 'Source type not specified',
        sourceGroup: classifySource(reference),
        articles: [{ slug: article.slug, title: article.title, category: article.category }],
      });
    }
  }

  return [...indexed.values()].sort((a, b) => {
    const yearDifference = Number(b.year || 0) - Number(a.year || 0);
    return yearDifference || a.title.localeCompare(b.title);
  });
}
