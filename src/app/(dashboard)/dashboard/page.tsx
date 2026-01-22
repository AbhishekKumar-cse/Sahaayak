import { generateRescueRecommendations } from '@/ai/flows/generate-rescue-recommendations';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { mockSearchResults } from '@/lib/mock-data';
import Image from 'next/image';
import { AlertCircle, FileText, Image as ImageIcon, AudioWaveform, Activity } from 'lucide-react';

const modalityIcons = {
  image: <ImageIcon className="h-4 w-4" />,
  audio: <AudioWaveform className="h-4 w-4" />,
  text: <FileText className="h-4 w-4" />,
  sensor: <Activity className="h-4 w-4" />,
};

export default async function DashboardPage() {
  const mapImage = PlaceHolderImages.find((img) => img.id === 'dashboard-map');
  
  // The AI flow expects 'any' but our mock data is typed. This is fine.
  const recommendations = await generateRescueRecommendations({ searchResults: mockSearchResults });

  // Group evidence by location for display
  const evidenceByLocation: { [key: string]: any[] } = {};
  mockSearchResults.forEach(result => {
    if (!evidenceByLocation[result.location]) {
      evidenceByLocation[result.location] = [];
    }
    evidenceByLocation[result.location].push(result);
  });

  return (
    <div className="flex-1 p-4 sm:p-6 md:p-8">
      <h1 className="text-2xl font-bold tracking-tight mb-6">Recommendation Dashboard</h1>
      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Priority Zones Map</CardTitle>
            </CardHeader>
            <CardContent>
              {mapImage && (
                <Image
                  alt="Disaster Map"
                  className="rounded-lg object-cover aspect-video w-full"
                  height={600}
                  src={mapImage.imageUrl}
                  width={800}
                  data-ai-hint={mapImage.imageHint}
                />
              )}
            </CardContent>
          </Card>
        </div>
        <div className="lg:col-span-1 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>AI-Generated Recommendations</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {recommendations.priorityZones.map((zone) => (
                <div key={zone.location} className="border p-4 rounded-lg bg-card-foreground/5">
                  <h3 className="font-semibold text-lg flex items-center gap-2">
                    <AlertCircle className="h-5 w-5 text-destructive" />
                    {zone.location}
                  </h3>
                  <Badge variant={zone.riskScore > 75 ? "destructive" : "secondary"} className="mt-1">
                    Risk Score: {zone.riskScore}
                  </Badge>
                  <p className="text-sm text-muted-foreground mt-2">{zone.recommendationText}</p>
                  
                  <h4 className="font-medium mt-4 mb-2 text-sm">Evidence:</h4>
                  <ul className="space-y-1 text-xs list-none pl-0">
                    {evidenceByLocation[zone.location]?.map(item => (
                       <li key={item.id} className="flex items-start gap-2 text-muted-foreground">
                         <span className="mt-0.5">{modalityIcons[item.modality]}</span>
                         <span>{item.content}</span>
                       </li>
                    ))}
                  </ul>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
