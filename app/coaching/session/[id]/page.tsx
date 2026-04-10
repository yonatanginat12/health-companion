'use client'
import { useState, useRef, useEffect } from 'react'
import { useDemoData } from '@/context/DemoContext'
import { AppShell } from '@/components/shell/AppShell'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Avatar } from '@/components/ui/Avatar'
import { coaches } from '@/data/coaches'
import Link from 'next/link'

interface Message { role: 'user' | 'assistant'; content: string }

export default function CoachingSessionPage() {
  const { state, currentBiometrics, currentPhase, activeInterventions, weightLostKg } = useDemoData()
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: `Hi Alex! I'm Dr. Sarah Chen. Great to connect with you today. I can see you're currently in the **${currentPhase.label}** phase (Month ${state.currentMonth}), down ${weightLostKg}kg from your starting weight. How are you feeling today?`,
    },
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)
  const myCoach = coaches.find((c) => c.id === state.coaching.selectedCoachId) ?? coaches[0]

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const sendMessage = async () => {
    if (!input.trim() || loading) return
    const userContent = input.trim()
    setInput('')
    setMessages((prev) => [...prev, { role: 'user', content: userContent }])
    setLoading(true)

    try {
      const res = await fetch('/api/coaching/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, { role: 'user', content: userContent }],
          context: {
            currentMonth: state.currentMonth,
            phase: currentPhase.label,
            weightKg: currentBiometrics.weightKg,
            weightLostKg,
            cholesterol: currentBiometrics.cholesterolTotal,
            glucose: currentBiometrics.glucoseFasting,
            bp: `${currentBiometrics.systolicBP}/${currentBiometrics.diastolicBP}`,
            interventions: activeInterventions.map((i) => i.name).join(', '),
          },
        }),
      })

      if (!res.ok) throw new Error('Failed')

      const reader = res.body?.getReader()
      const decoder = new TextDecoder()
      let assistantContent = ''

      setMessages((prev) => [...prev, { role: 'assistant', content: '' }])

      if (reader) {
        while (true) {
          const { done, value } = await reader.read()
          if (done) break
          const chunk = decoder.decode(value)
          const lines = chunk.split('\n')
          for (const line of lines) {
            if (line.startsWith('data: ')) {
              const data = line.slice(6)
              if (data === '[DONE]') break
              try {
                const parsed = JSON.parse(data)
                const text = parsed.delta?.text || ''
                assistantContent += text
                setMessages((prev) => [
                  ...prev.slice(0, -1),
                  { role: 'assistant', content: assistantContent },
                ])
              } catch { /* ignore parse errors */ }
            }
          }
        }
      }
    } catch {
      setMessages((prev) => [...prev, { role: 'assistant', content: "I'm sorry, I had trouble connecting. Please try again." }])
    } finally {
      setLoading(false)
    }
  }

  return (
    <AppShell>
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center gap-3 mb-5">
          <Link href="/coaching" className="text-slate-400 hover:text-slate-600 text-sm">← Back</Link>
          <div className="flex items-center gap-2">
            <Avatar initials="SC" size="md" color="bg-gradient-to-br from-violet-500 to-purple-600" />
            <div>
              <p className="text-sm font-semibold text-slate-900">{myCoach.name}</p>
              <div className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                <span className="text-xs text-green-600">Online</span>
              </div>
            </div>
          </div>
        </div>

        <Card padding="none" className="flex flex-col" style={{ height: '70vh' }}>
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((msg, i) => (
              <div key={i} className={`flex gap-2.5 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                {msg.role === 'assistant' && (
                  <Avatar initials="SC" size="sm" color="bg-gradient-to-br from-violet-500 to-purple-600" />
                )}
                <div className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm ${
                  msg.role === 'assistant' ? 'bg-slate-50 border border-slate-100 text-slate-800' : 'bg-blue-600 text-white'
                }`}>
                  {msg.content.split('\n').map((line, j) => {
                    const parts = line.split(/\*\*(.*?)\*\*/g)
                    return (
                      <p key={j} className={j > 0 ? 'mt-1' : ''}>
                        {parts.map((part, k) => k % 2 === 1 ? <strong key={k}>{part}</strong> : part)}
                      </p>
                    )
                  })}
                  {msg.role === 'assistant' && loading && i === messages.length - 1 && msg.content === '' && (
                    <div className="flex items-center gap-1 py-0.5">
                      <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                      <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                      <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                  )}
                </div>
              </div>
            ))}
            <div ref={bottomRef} />
          </div>

          {/* Input */}
          <div className="p-4 border-t border-slate-100 flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
              placeholder={`Message Dr. ${myCoach.name.split(' ')[1]}...`}
              className="flex-1 px-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-300 focus:bg-white transition-colors"
              disabled={loading}
            />
            <Button onClick={sendMessage} disabled={loading || !input.trim()} loading={loading}>Send</Button>
          </div>
        </Card>
      </div>
    </AppShell>
  )
}
