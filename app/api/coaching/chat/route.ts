import Anthropic from '@anthropic-ai/sdk'
import { NextRequest } from 'next/server'

const client = new Anthropic()

interface MessageInput {
  role: 'user' | 'assistant'
  content: string
}

interface ContextInput {
  currentMonth: number
  phase: string
  weightKg: number
  weightLostKg: number
  cholesterol: number
  glucose: number
  bp: string
  interventions: string
}

export async function POST(req: NextRequest) {
  const { messages, context } = await req.json() as { messages: MessageInput[]; context: ContextInput }

  const systemPrompt = `You are Dr. Sarah Chen, a clinical health coach specializing in metabolic health, weight management, and GLP-1 therapy. You are speaking with Alex Johnson, your patient.

Current status (Month ${context.currentMonth}):
- Weight: ${context.weightKg}kg (started at 95kg, target 75kg, lost ${context.weightLostKg}kg so far)
- Current phase: ${context.phase}
- Cholesterol: ${context.cholesterol} mg/dL (target < 200)
- Fasting glucose: ${context.glucose} mg/dL (target < 100)
- Blood pressure: ${context.bp} mmHg (target < 120/80)
- Active interventions: ${context.interventions || 'lifestyle only'}

Your role:
- Be warm, encouraging, and evidence-based
- Reference Alex's specific numbers when relevant
- Keep responses concise (2-4 short paragraphs max)
- Focus on practical, actionable guidance
- Celebrate wins, address concerns with empathy
- Never diagnose or prescribe, but you can discuss existing treatment plans`

  const stream = await client.messages.stream({
    model: 'claude-haiku-4-5-20251001',
    max_tokens: 512,
    system: systemPrompt,
    messages: messages.map((m: MessageInput) => ({ role: m.role, content: m.content })),
  })

  const readable = new ReadableStream({
    async start(controller) {
      try {
        for await (const event of stream) {
          if (event.type === 'content_block_delta' && event.delta.type === 'text_delta') {
            const data = JSON.stringify({ delta: { text: event.delta.text } })
            controller.enqueue(new TextEncoder().encode(`data: ${data}\n\n`))
          }
        }
        controller.enqueue(new TextEncoder().encode('data: [DONE]\n\n'))
        controller.close()
      } catch (err) {
        controller.error(err)
      }
    },
  })

  return new Response(readable, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      'Connection': 'keep-alive',
    },
  })
}
