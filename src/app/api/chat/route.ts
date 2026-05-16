import { streamText } from 'ai';
import { createOpenAI } from '@ai-sdk/openai';
import { NextRequest, NextResponse } from 'next/server';
import { checkRateLimit } from '@/lib/rateLimit';
import { z } from 'zod';

export const runtime = 'nodejs';
export const maxDuration = 30;

// Zod validation schema for chat messages
const chatMessageSchema = z.object({
  role: z.enum(['user', 'assistant']),
  content: z.string().min(1, 'Message cannot be empty'),
});

const chatRequestSchema = z.object({
  messages: z.array(chatMessageSchema).min(1, 'At least one message required'),
});

type ChatRequest = z.infer<typeof chatRequestSchema>;

const systemPrompt = `You are Koen's portfolio assistant. Koen Vorsters is a Product Engineer from Belgium specialising in AI agents, IoT systems, and full-stack development with Next.js, TypeScript, and Python.

Answer questions about Koen's work, skills, projects, and blog posts. Be concise, friendly, and professional. If asked about something unrelated to Koen's portfolio, politely redirect.

Key facts about Koen:
- Location: Belgium
- Specialties: AI agents (Ollama, LLMs), IoT (MQTT, InfluxDB), Full-stack (Next.js, TypeScript, Python)
- Notable projects: AI Agent Platform, IoT Dashboard, Portfolio Website
- Blog topics: AI/ML, IoT pipelines, software architecture
- Open to new projects and collaborations`;

export async function POST(request: NextRequest) {
  // Rate limiting: 10 messages per hour per IP
  const ip = request.headers.get('x-forwarded-for') ?? 'anonymous';
  const allowed = await checkRateLimit(ip, 10);
  if (!allowed) {
    return NextResponse.json(
      { error: 'Too many requests. Please try again in an hour.' },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: 'Invalid request format' },
      { status: 400 }
    );
  }

  // Validate request with Zod
  const parsed = chatRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: 'Invalid request', details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const { messages } = parsed.data;

  const ollamaBaseUrl = process.env.OLLAMA_BASE_URL ?? 'http://localhost:11434/v1';
  const ollamaModel = process.env.OLLAMA_MODEL ?? 'llama3.2';

  try {
    const ollama = createOpenAI({
      baseURL: ollamaBaseUrl,
      apiKey: 'ollama', // Ollama doesn't require a real key
    });

    const result = streamText({
      model: ollama(ollamaModel),
      system: systemPrompt,
      messages,
      maxOutputTokens: 500,
    });

    return result.toTextStreamResponse();
  } catch (error) {
    console.error('[Chat] Error:', error);
    return NextResponse.json(
      { error: 'AI service unavailable. Please try again later.' },
      { status: 503 }
    );
  }
}
