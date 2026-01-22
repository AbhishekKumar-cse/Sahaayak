# **App Name**: Sahaayak

## Core Features:

- Multimodal Data Ingestion: Ingest satellite/drone images, SOS audio, text reports, social media, and sensor data.
- Data Preprocessing and Embedding: Process ingested data: create CLIP image embeddings, Whisper transcriptions + Sentence-BERT embeddings, Sentence-BERT text embeddings, and time-series embeddings for sensor data.
- Qdrant Vector Storage: Store vector embeddings and metadata in Qdrant for efficient retrieval.
- Hybrid Search and Retrieval: Perform semantic and metadata-based hybrid searches using Qdrant to retrieve relevant information based on text queries and filters.
- Recommendation Dashboard: Display prioritized zones on a map, along with retrieved evidence per zone.
- AI-Powered Recommendations: Generate evidence-backed rescue zone recommendations using an LLM tool, including explanation text referencing the retrieved evidence.
- Risk Scoring: The risk score will be based on the counts of distress signals and the sensor threshold breaches.

## Style Guidelines:

- Primary color: Dark blue (#224379) to evoke a sense of trust, security, and intelligence appropriate to crisis response.
- Background color: Very light blue (#E0F0FB) to offer a calm, clean base, with the same connotations of safety.
- Accent color: Light blue (#56A0E8), which is closely analogous, is set brighter than the primary to indicate important or interactive elements.
- Body and headline font: 'Inter' (sans-serif) will be used to promote a clean, objective user experience. 
- Use clear, easily recognizable icons to represent different data modalities (image, audio, text, sensor).
- Design a clean, intuitive layout with a map visualization panel, an evidence list panel, and a recommendation panel.
- Use subtle animations for data loading and updates to provide real-time feedback.