import { config } from 'dotenv';
config();

import '@/ai/flows/extract-fir-text.ts';
import '@/ai/flows/generate-fir-briefing.ts';
import '@/ai/flows/regenerate-fir-insights.ts';
import '@/ai/flows/fir-chat-advisor.ts';