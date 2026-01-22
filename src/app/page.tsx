import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function Home() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'landing-hero');

  return (
    <div className="flex flex-col min-h-screen">
      <header className="px-4 lg:px-6 h-14 flex items-center bg-card shadow-sm">
        <Link className="flex items-center justify-center" href="#">
          <MountainIcon className="h-6 w-6 text-primary" />
          <span className="sr-only">Sahaayak</span>
        </Link>
        <nav className="ml-auto flex gap-4 sm:gap-6">
          <Link
            className="text-sm font-medium hover:underline underline-offset-4"
            href="#features"
          >
            Features
          </Link>
          <Button asChild>
            <Link href="/dashboard">Launch App</Link>
          </Button>
        </nav>
      </header>
      <main className="flex-1">
        <section className="w-full pt-12 md:pt-24 lg:pt-32 bg-card">
          <div className="px-4 md:px-6 space-y-10 xl:space-y-16">
            <div className="grid max-w-[1300px] mx-auto gap-4 px-4 sm:px-6 md:px-10 md:grid-cols-2 md:gap-16">
              <div>
                <h1 className="lg:leading-tighter text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl xl:text-[3.4rem] 2xl:text-[3.75rem] text-primary">
                  Sahaayak: Multimodal Disaster Response Agent
                </h1>
                <p className="mx-auto max-w-[700px] text-foreground/80 md:text-xl mt-4">
                  An AI-powered intelligence system that ingests multimodal data to provide evidence-backed rescue recommendations.
                </p>
                <div className="mt-6">
                  <Button asChild size="lg">
                    <Link href="/dashboard">
                      Go to Dashboard
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>
                </div>
              </div>
              <div className="flex justify-center">
                {heroImage && (
                  <Image
                    alt="Hero"
                    className="rounded-xl object-cover aspect-video overflow-hidden"
                    height="600"
                    src={heroImage.imageUrl}
                    width="800"
                    data-ai-hint={heroImage.imageHint}
                  />
                )}
              </div>
            </div>
          </div>
        </section>
        <section id="features" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container space-y-12 px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-primary">Core Features</h2>
                <p className="max-w-[900px] text-foreground/80 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Leveraging cutting-edge AI to streamline disaster response and save lives.
                </p>
              </div>
            </div>
            <div className="mx-auto grid items-start gap-8 sm:max-w-4xl sm:grid-cols-2 md:gap-12 lg:max-w-5xl lg:grid-cols-3">
              <FeatureCard title="Multimodal Data Ingestion" description="Ingest satellite images, SOS audio, text reports, and sensor data from various sources." />
              <FeatureCard title="Hybrid Search" description="Perform semantic and metadata-based searches to find relevant information quickly." />
              <FeatureCard title="AI Recommendations" description="Generate evidence-backed rescue zone recommendations using advanced AI models." />
              <FeatureCard title="Qdrant Vector Storage" description="Store vector embeddings and metadata in a high-performance Qdrant database." />
              <FeatureCard title="Recommendation Dashboard" description="Visualize priority zones on a map with retrieved evidence for each location." />
              <FeatureCard title="Risk Scoring" description="Automatically calculate risk scores based on distress signals and sensor data breaches." />
            </div>
          </div>
        </section>
      </main>
      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t bg-card">
        <p className="text-xs text-foreground/70">© 2024 Sahaayak. All rights reserved.</p>
      </footer>
    </div>
  );
}

const FeatureCard = ({ title, description }: { title: string, description: string }) => (
  <div className="grid gap-1">
    <h3 className="text-lg font-bold">{title}</h3>
    <p className="text-sm text-foreground/80">{description}</p>
  </div>
);

function MountainIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m8 3 4 8 5-5 5 15H2L8 3z" />
    </svg>
  );
}
