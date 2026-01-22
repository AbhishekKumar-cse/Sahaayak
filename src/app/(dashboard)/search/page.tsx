import { SearchView } from '@/components/search-view';
import { mockSearchResults } from '@/lib/mock-data';

export default function SearchPage() {
  return (
    <div className="flex-1 p-4 sm:p-6 md:p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-2xl font-bold tracking-tight mb-6">Search & Retrieval</h1>
        <SearchView allResults={mockSearchResults} />
      </div>
    </div>
  );
}
