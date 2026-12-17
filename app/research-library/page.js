import { getResearchLibraryEntries } from '../../lib/researchLibrary';
import ResearchLibrary from '../../components/ResearchLibrary';

export const metadata = {
  title: 'Research Library',
  description: 'Search retinal science literature, clinical-trial registries, regulatory records and technical standards cited across Retina.blog.',
};

export default function ResearchLibraryPage() {
  const entries = getResearchLibraryEntries();
  return <ResearchLibrary entries={entries} />;
}
