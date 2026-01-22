'use client';

import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { SearchResult } from '@/lib/mock-data';
import Image from 'next/image';
import { AudioWaveform, FileText, Image as ImageIcon, Activity, Search as SearchIcon, Filter } from 'lucide-react';
import { Badge } from './ui/badge';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { ClientOnly } from './client-only';

const modalityIcons = {
  image: <ImageIcon className="h-5 w-5 text-muted-foreground" />,
  audio: <AudioWaveform className="h-5 w-5 text-muted-foreground" />,
  text: <FileText className="h-5 w-5 text-muted-foreground" />,
  sensor: <Activity className="h-5 w-5 text-muted-foreground" />,
};

type Filters = {
  modalities: ('image' | 'audio' | 'text' | 'sensor')[];
  urgencies: ('Low' | 'Medium' | 'High')[];
};

export function SearchView({ allResults }: { allResults: SearchResult[] }) {
  const [query, setQuery] = useState('');
  const [filters, setFilters] = useState<Filters>({
    modalities: [],
    urgencies: [],
  });
  const [searchResults, setSearchResults] = useState<SearchResult[]>(allResults);

  const handleSearch = () => {
    // In a real app, this would be an API call with query and filters
    const filtered = allResults.filter(item => {
      const queryMatch = query ? item.content.toLowerCase().includes(query.toLowerCase()) || item.location.toLowerCase().includes(query.toLowerCase()) : true;
      const modalityMatch = filters.modalities.length > 0 ? filters.modalities.includes(item.modality) : true;
      const urgencyMatch = filters.urgencies.length > 0 ? filters.urgencies.includes(item.urgency) : true;
      return queryMatch && modalityMatch && urgencyMatch;
    });
    setSearchResults(filtered);
  };
  
  const handleModalityChange = (modality: SearchResult['modality'], checked: boolean | 'indeterminate') => {
    setFilters(prev => ({
      ...prev,
      modalities: checked ? [...prev.modalities, modality] : prev.modalities.filter(m => m !== modality)
    }));
  };
  
  const handleUrgencyChange = (urgency: SearchResult['urgency'], checked: boolean | 'indeterminate') => {
    setFilters(prev => ({
      ...prev,
      urgencies: checked ? [...prev.urgencies, urgency] : prev.urgencies.filter(u => u !== urgency)
    }));
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-grow">
               <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
               <Input
                type="search"
                placeholder="Search for distress signals, locations, keywords..."
                className="w-full pl-10"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              />
            </div>
           
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" className="shrink-0">
                  <Filter className="mr-2 h-4 w-4" />
                  Filters
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-80">
                <div className="grid gap-4">
                  <div className="space-y-2">
                    <h4 className="font-medium leading-none">Filters</h4>
                    <p className="text-sm text-muted-foreground">
                      Refine your search results.
                    </p>
                  </div>
                  <div className="grid gap-2">
                    <h5 className="text-sm font-medium">Modality</h5>
                    {(['image', 'audio', 'text', 'sensor'] as const).map(modality => (
                      <div key={modality} className="flex items-center space-x-2">
                        <Checkbox id={`modality-${modality}`} onCheckedChange={(c) => handleModalityChange(modality, c)} />
                        <Label htmlFor={`modality-${modality}`} className="capitalize">{modality}</Label>
                      </div>
                    ))}
                  </div>
                  <div className="grid gap-2">
                    <h5 className="text-sm font-medium">Urgency</h5>
                    {(['High', 'Medium', 'Low'] as const).map(urgency => (
                      <div key={urgency} className="flex items-center space-x-2">
                        <Checkbox id={`urgency-${urgency}`} onCheckedChange={(c) => handleUrgencyChange(urgency, c)} />
                        <Label htmlFor={`urgency-${urgency}`} className="capitalize">{urgency}</Label>
                      </div>
                    ))}
                  </div>
                </div>
              </PopoverContent>
            </Popover>

            <Button onClick={handleSearch}>
              <SearchIcon className="mr-2 h-4 w-4" />
              Search
            </Button>
          </div>
        </CardContent>
      </Card>
      
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {searchResults.length > 0 ? searchResults.map(result => (
          <Card key={result.id} className="flex flex-col">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">{result.location}</CardTitle>
              {modalityIcons[result.modality]}
            </CardHeader>
            <CardContent className="flex-grow">
              {result.imageUrl && (
                <div className="mb-4">
                  <Image
                    alt={result.content}
                    className="rounded-md object-cover aspect-video"
                    height={200}
                    src={result.imageUrl}
                    width={400}
                    data-ai-hint={result.imageHint}
                  />
                </div>
              )}
              <p className="text-sm text-muted-foreground">{result.content}</p>
            </CardContent>
            <div className="p-4 pt-0 flex items-center justify-between text-xs text-muted-foreground">
              <ClientOnly>
                <span>{new Date(result.timestamp).toLocaleString()}</span>
              </ClientOnly>
              <Badge variant={result.urgency === 'High' ? 'destructive' : result.urgency === 'Medium' ? 'secondary' : 'default'} className="capitalize">{result.urgency}</Badge>
            </div>
          </Card>
        )) : (
            <div className="col-span-full text-center py-12 text-muted-foreground">
                <p>No results found. Try adjusting your search or filters.</p>
            </div>
        )}
      </div>
    </div>
  );
}
