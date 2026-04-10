'use client'
import { useState } from 'react'
import { useDemoData } from '@/context/DemoContext'
import { AppShell } from '@/components/shell/AppShell'
import { Card } from '@/components/ui/Card'
import { Tabs } from '@/components/ui/Tabs'
import { CoachCard } from '@/components/coaching/CoachCard'
import { SessionCard } from '@/components/coaching/SessionCard'
import { MandatoryCoachingBanner } from '@/components/coaching/MandatoryCoachingBanner'
import { coaches } from '@/data/coaches'
import Link from 'next/link'
import { Button } from '@/components/ui/Button'

const TABS = [
  { id: 'sessions', label: 'Sessions' },
  { id: 'coach', label: 'My Coach' },
  { id: 'find', label: 'Find a Coach' },
]

export default function CoachingPage() {
  const { state, currentMonth, requiresCoaching } = useDemoData()
  const [activeTab, setActiveTab] = useState('sessions')

  const myCoach = coaches.find((c) => c.id === state.coaching.selectedCoachId) ?? coaches[0]
  const pastSessions = state.coaching.sessions.filter((s) => s.month < currentMonth || s.status === 'completed')
  const upcomingSessions = state.coaching.sessions.filter((s) => s.month >= currentMonth && s.status !== 'completed')

  return (
    <AppShell>
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-5">
          <h1 className="text-2xl font-bold text-slate-900">Coaching</h1>
          <Link href="/coaching/session/new">
            <Button size="sm">+ New Session</Button>
          </Link>
        </div>

        {requiresCoaching && <MandatoryCoachingBanner />}

        <Tabs tabs={TABS} activeTab={activeTab} onChange={setActiveTab} className="mb-5" />

        {activeTab === 'sessions' && (
          <div className="space-y-5">
            {upcomingSessions.length > 0 && (
              <Card>
                <h2 className="text-sm font-semibold text-slate-700 mb-3">Upcoming</h2>
                <div className="space-y-3">
                  {upcomingSessions.map((s) => (
                    <SessionCard key={s.id} session={s} />
                  ))}
                </div>
              </Card>
            )}
            <Card>
              <h2 className="text-sm font-semibold text-slate-700 mb-3">Session History</h2>
              {pastSessions.length === 0 ? (
                <p className="text-sm text-slate-400 text-center py-6">No sessions yet. Use the month scrubber to move to Month 3+.</p>
              ) : (
                <div className="space-y-3">
                  {pastSessions.slice().reverse().map((s) => (
                    <SessionCard key={s.id} session={s} />
                  ))}
                </div>
              )}
            </Card>
          </div>
        )}

        {activeTab === 'coach' && (
          <Card>
            <CoachCard coach={myCoach} isSelected />
            <div className="mt-4 pt-4 border-t border-slate-100">
              <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">Certifications</h3>
              <div className="space-y-1">
                {myCoach.certifications.map((c) => (
                  <div key={c} className="flex items-center gap-2 text-sm text-slate-600">
                    <span className="text-green-500">✓</span>{c}
                  </div>
                ))}
              </div>
              <div className="mt-4">
                <Link href="/coaching/session/new">
                  <Button className="w-full">Chat with Dr. Sarah Chen</Button>
                </Link>
              </div>
            </div>
          </Card>
        )}

        {activeTab === 'find' && (
          <div className="space-y-3">
            {coaches.map((coach) => (
              <CoachCard key={coach.id} coach={coach} isSelected={coach.id === state.coaching.selectedCoachId} />
            ))}
          </div>
        )}
      </div>
    </AppShell>
  )
}
