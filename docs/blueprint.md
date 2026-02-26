# **App Name**: USTICE AI

## Core Features:

- Secure FIR Image Upload & OCR Processing: Users can upload FIR images. A robust OCR pipeline (upscaling, denoising, CLAHE, adaptive threshold) extracts text, followed by AI-driven text cleanup to handle noisy scans, with fallback logic between Gemini and OpenAI for reliability.
- AI-Powered Investigative Insights: Generate key investigative outputs from the cleaned FIR text using AI. This includes character questions, profiles for involved parties, identification of relevant locations, and a chronological investigation roadmap.
- Interactive Location Visualization: Display detected locations from the FIR text on an interactive map using MapLibre and Nominatim, providing a clear geographical context for the investigation.
- Context-Aware Chat Advisor Tool: Engage with a generative AI chat advisor that is aware of the specific FIR context, allowing users to ask follow-up questions and get intelligent suggestions related to their investigation.
- PDF Report Generation & Email Sharing: Generate a concise, exportable PDF report of the FIR analysis and investigative insights. Provides an optional feature for direct email delivery of the report via SMTP.
- Text Review and AI Rescan Flow: Enable users to review and manually edit the OCR-extracted text. A 'Rescan' option allows users to regenerate all AI-powered insights based on their corrected text, facilitating iterative refinement.

## Style Guidelines:

- Primary color: Deep violet (#5828A3), representing depth of analysis and authority.
- Background color: A very dark, subtle purplish-grey (#1B181E), providing a professional and focused backdrop for analytical work.
- Accent color: A vibrant light blue (#9ABDFF), offering high contrast and symbolizing digital intelligence and clarity against the dark scheme.
- Headlines: 'Space Grotesk' (sans-serif) for a modern, tech-informed and precise feel. Body text: 'Inter' (sans-serif) for high readability and a neutral, objective presentation of information.
- Use modern, clean, and conceptual icons related to investigation, law, and data analysis to complement the professional aesthetic.
- Implement a clear, dashboard-centric layout with structured content areas, emphasizing data hierarchy and intuitive navigation for analytical workflows.
- Incorporate subtle and functional animations, such as content loading indicators or smooth transitions between analysis stages, to enhance user experience without distraction.