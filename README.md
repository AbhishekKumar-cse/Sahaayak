# Sahaayak – Multimodal Disaster Response Memory Agent

Sahaayak is an AI-powered intelligence system designed to streamline disaster response operations. It ingests, processes, and analyzes multimodal data from various sources to provide actionable, evidence-backed rescue recommendations.

The application serves as a proof-of-concept for how modern AI and web technologies can be combined to create powerful tools for humanitarian aid and crisis management.

## Core Features

-   **Multimodal Data Ingestion:** Upload data from various sources, including satellite/drone imagery, SOS audio recordings, text reports, and sensor data.
-   **AI-Powered Search:** Perform semantic and metadata-based searches across all ingested data to find relevant information quickly.
-   **Generative AI Recommendations:** Leverages Genkit and Google's Gemini models to analyze disparate data points, compute risk scores, and generate clear, evidence-backed recommendations for prioritizing rescue zones.
-   **Interactive Dashboard:** Visualize high-risk priority zones on a map, review AI-generated recommendations, and inspect the underlying evidence for each decision.
-   **Risk Scoring:** Automatically calculates risk scores for different zones based on factors like distress signal frequency and sensor data breaches.

## Technology Stack

-   **Framework:** [Next.js](https://nextjs.org/) (with App Router)
-   **Language:** [TypeScript](https://www.typescriptlang.org/)
-   **AI/Generative:** [Genkit](https://firebase.google.com/docs/genkit) with Google Gemini
-   **UI:** [React](https://react.dev/)
-   **Styling:** [Tailwind CSS](https://tailwindcss.com/)
-   **Components:** [ShadCN UI](https://ui.shadcn.com/)
-   **Icons:** [Lucide React](https://lucide.dev/)

## Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

-   Node.js (v18 or later recommended)
-   npm (or a compatible package manager like yarn or pnpm)

### 1. Installation

First, clone the repository and install the necessary dependencies.

```bash
npm install
```

### 2. Environment Setup

The AI features in this application are powered by Genkit, which uses Google's Gemini family of models. To use these features, you must provide a Google AI API key.

1.  Create a new file named `.env` in the root of your project directory.
2.  Add your API key to the `.env` file:

    ```
    GEMINI_API_KEY="YOUR_GOOGLE_AI_API_KEY"
    ```

    You can obtain a free API key from [Google AI Studio](https://aistudio.google.com/app/apikey).

### 3. Running the Application

This application consists of two main parts: the **Next.js frontend** and the **Genkit AI flows**. You need to run both concurrently in separate terminal windows for the application to function correctly.

**Terminal 1: Start the Next.js Development Server**

This command starts the web interface.

```bash
npm run dev
```

The application will be available at `http://localhost:9002`.

**Terminal 2: Start the Genkit Flows**

This command starts the local Genkit server, which makes the AI flows available for the Next.js application to call. Using `genkit:watch` ensures that any changes you make to the flows are automatically reloaded.

```bash
npm run genkit:watch
```

With both servers running, you can now use all the features of the Sahaayak application.

## Available Scripts

-   `npm run dev`: Runs the Next.js app in development mode with Turbopack for fast performance.
-   `npm run build`: Builds the application for production.
-   `npm run start`: Starts a Next.js production server.
-   `npm run genkit:dev`: Starts the Genkit flows.
-   `npm run genkit:watch`: Starts the Genkit flows and watches for file changes.
-   `npm run lint`: Runs ESLint to analyze the code for potential errors.
-   `npm run typecheck`: Runs the TypeScript compiler to check for type errors.
