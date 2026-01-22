import { IngestForm } from '@/components/ingest-form';

export default function IngestPage() {
  return (
    <div className="flex-1 p-4 sm:p-6 md:p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold tracking-tight mb-6">Data Ingestion</h1>
        <IngestForm />
      </div>
    </div>
  );
}
