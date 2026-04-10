'use client'
import { useState, useRef, useEffect } from 'react'
import { PLAN_CHAT_SCRIPT } from '@/data/plan-chat-script'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/Button'
import { Avatar } from '@/components/ui/Avatar'
import type { ChatMessage } from '@/types/health'

export function PlanBuilderChat({ onComplete }: { onComplete?: () => void }) {
  const [visibleCount, setVisibleCount] = useState(1)
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState<ChatMessage[]>([PLAN_CHAT_SCRIPT[0]])
  const [isTyping, setIsTyping] = useState(false)
  const [isDone, setIsDone] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isTyping])

  const handleSend = () => {
    if (!input.trim()) return
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: input.trim(),
      timestamp: new Date().toISOString(),
      context: 'plan_building',
    }
    setMessages((prev) => [...prev, userMsg])
    setInput('')
    setIsTyping(true)

    // Find next assistant message from script
    const nextScriptIndex = visibleCount
    setTimeout(() => {
      setIsTyping(false)
      if (nextScriptIndex < PLAN_CHAT_SCRIPT.length) {
        const nextMsg = PLAN_CHAT_SCRIPT[nextScriptIndex]
        if (nextMsg.role === 'assistant') {
          setMessages((prev) => [...prev, nextMsg])
          const newCount = nextScriptIndex + 1
          setVisibleCount(newCount)
          // Last script message shown — signal completion
          if (newCount >= PLAN_CHAT_SCRIPT.length) {
            setIsDone(true)
            onComplete?.()
          }
        } else {
          // Skip user script messages, get next assistant
          const assistantMsg = PLAN_CHAT_SCRIPT.slice(nextScriptIndex).find(m => m.role === 'assistant')
          if (assistantMsg) {
            setMessages((prev) => [...prev, assistantMsg])
            const newCount = PLAN_CHAT_SCRIPT.indexOf(assistantMsg) + 1
            setVisibleCount(newCount)
            if (newCount >= PLAN_CHAT_SCRIPT.length) {
              setIsDone(true)
              onComplete?.()
            }
          }
        }
      } else {
        // Already past end — just echo completion again if somehow re-triggered
        setIsDone(true)
        onComplete?.()
      }
    }, 1200)
  }

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto space-y-3 pr-1">
        {messages.map((msg) => (
          <div key={msg.id} className={cn('flex gap-2.5', msg.role === 'user' && 'flex-row-reverse')}>
            {msg.role === 'assistant' && (
              <Avatar initials="HC" size="sm" color="bg-gradient-to-br from-blue-500 to-indigo-600" />
            )}
            <div className={cn(
              'max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm',
              msg.role === 'assistant'
                ? 'bg-slate-50 border border-slate-100 text-slate-800'
                : 'bg-blue-600 text-white',
            )}>
              {msg.content.split('\n').map((line, i) => {
                // Render **bold** text
                const parts = line.split(/\*\*(.*?)\*\*/g)
                return (
                  <p key={i} className={i > 0 ? 'mt-1' : ''}>
                    {parts.map((part, j) => j % 2 === 1 ? <strong key={j}>{part}</strong> : part)}
                  </p>
                )
              })}
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex gap-2.5">
            <Avatar initials="HC" size="sm" color="bg-gradient-to-br from-blue-500 to-indigo-600" />
            <div className="bg-slate-50 border border-slate-100 rounded-2xl px-3.5 py-2.5 flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
              <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
              <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>
      {!isDone && (
        <div className="mt-3 flex gap-2 pt-3 border-t border-slate-100">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Reply to your health AI..."
            className="flex-1 px-3.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-300 focus:bg-white transition-colors"
          />
          <Button onClick={handleSend} size="sm" disabled={!input.trim() || isTyping}>Send</Button>
        </div>
      )}
    </div>
  )
}
