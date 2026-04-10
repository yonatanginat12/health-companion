'use client'

import { createContext, useContext, useState, useMemo, type ReactNode } from 'react'
import type { DemoState, TimelinePhase, BiometricSnapshot, Intervention, Goal } from '@/types/health'
import { alexProfile } from '@/data/alex-profile'
import { alexBiometrics } from '@/data/alex-biometrics'
import { alexGoals } from '@/data/alex-goals'
import { alexPlan } from '@/data/alex-plan'
import { timelinePhases, timelineEvents } from '@/data/alex-timeline'
import { alexInterventions } from '@/data/alex-interventions'
import { alexSessions } from '@/data/alex-coaching'
import { alexGlp1 } from '@/data/alex-glp1'

interface DemoContextValue {
  state: DemoState
  currentMonth: number
  setCurrentMonth: (month: number) => void
  currentPhase: TimelinePhase
  currentBiometrics: BiometricSnapshot
  prevBiometrics: BiometricSnapshot | null
  activeInterventions: Intervention[]
  activeGoals: Goal[]
  isOnGLP1: boolean
  isOnSupplements: boolean
  requiresCoaching: boolean
  isTapering: boolean
  weightLostKg: number
  weightToGoKg: number
  weightProgressPercent: number
  recommendationAlert: { month: number; message: string; type: 'supplement' | 'glp1' | 'taper' } | null
}

const DemoContext = createContext<DemoContextValue | null>(null)

export function DemoProvider({ children }: { children: ReactNode }) {
  const [currentMonth, setCurrentMonth] = useState(0)
  const onboardingDone = typeof window !== 'undefined' && localStorage.getItem('hc_onboarding_done') === 'true'

  const value = useMemo<DemoContextValue>(() => {
    const bio = alexBiometrics[Math.min(currentMonth, alexBiometrics.length - 1)]
    const prevBio = currentMonth > 0 ? alexBiometrics[currentMonth - 1] : null

    const phase = timelinePhases.find(
      (p) => currentMonth >= p.startMonth && currentMonth < p.endMonth
    ) ?? timelinePhases[timelinePhases.length - 1]

    const activeInterventions = alexInterventions.filter(
      (i) => i.startMonth <= currentMonth && (!i.endMonth || i.endMonth > currentMonth)
    )

    const isOnGLP1 = activeInterventions.some((i) => i.type === 'glp1')
    const isOnSupplements = activeInterventions.some((i) => i.type === 'supplement')
    const requiresCoaching = activeInterventions.some((i) => i.requiresCoaching)
    const isTapering = phase.type === 'tapering'

    const weightLostKg = parseFloat((alexProfile.startWeightKg - bio.weightKg).toFixed(1))
    const weightToGoKg = parseFloat((bio.weightKg - alexProfile.targetWeightKg).toFixed(1))
    const weightProgressPercent = Math.round(
      (weightLostKg / (alexProfile.startWeightKg - alexProfile.targetWeightKg)) * 100
    )

    // Derive goal progress based on current biometrics
    const activeGoals = alexGoals.map((g) => {
      let currentValue = g.startValue
      let status = g.status

      if (g.id === 'goal-weight') {
        currentValue = bio.weightKg
      } else if (g.id === 'goal-cholesterol') {
        currentValue = bio.cholesterolTotal
      } else if (g.id === 'goal-ldl') {
        currentValue = bio.cholesterolLDL
      } else if (g.id === 'goal-glucose') {
        currentValue = bio.glucoseFasting
      } else if (g.id === 'goal-bp') {
        currentValue = bio.systolicBP
      } else if (g.id === 'goal-activity') {
        currentValue = Math.min(4000 + currentMonth * 600, 10000)
      }

      const range = Math.abs(g.worstValue - g.targetValue)
      const progress = range > 0 ? Math.round(((g.worstValue - currentValue) / (g.worstValue - g.targetValue)) * 100) : 0
      const progressPercent = Math.max(0, Math.min(100, progress))

      if (progressPercent >= 100) status = 'achieved'
      else if (currentMonth <= 3 && progressPercent < 30) status = 'at_risk'
      else if (currentMonth > 3 && progressPercent < 40) status = 'at_risk'
      else status = 'on_track'

      return { ...g, currentValue, progressPercent, status }
    })

    // Recommendation alerts at key months
    let recommendationAlert: DemoContextValue['recommendationAlert'] = null
    if (currentMonth === 3) {
      recommendationAlert = {
        month: 3,
        message: "You've lost 4kg but the target was 6kg. Adding Berberine + Omega-3 supplements and bi-weekly coaching sessions to accelerate progress.",
        type: 'supplement',
      }
    } else if (currentMonth === 6) {
      recommendationAlert = {
        month: 6,
        message: "After 6 months, you're 6kg short of your mid-point goal. GLP-1 therapy (Semaglutide) is recommended. Coaching becomes mandatory.",
        type: 'glp1',
      }
    } else if (currentMonth === 10) {
      recommendationAlert = {
        month: 10,
        message: "You've reached -17kg — incredible progress! Time to begin tapering off GLP-1 and consolidate your habits for the long term.",
        type: 'taper',
      }
    }

    const state: DemoState = {
      profile: { ...alexProfile, currentWeightKg: bio.weightKg },
      currentMonth,
      biometrics: alexBiometrics,
      goals: activeGoals,
      plan: alexPlan,
      timeline: { phases: timelinePhases, events: timelineEvents },
      interventions: alexInterventions,
      coaching: {
        selectedCoachId: 'coach-sarah',
        sessions: alexSessions,
      },
      glp1: isOnGLP1 || isTapering ? alexGlp1 : null,
      onboardingComplete: onboardingDone,
      onboardingStep: onboardingDone ? 4 : 1,
    }

    return {
      state,
      currentMonth,
      setCurrentMonth,
      currentPhase: phase,
      currentBiometrics: bio,
      prevBiometrics: prevBio,
      activeInterventions,
      activeGoals,
      isOnGLP1,
      isOnSupplements,
      requiresCoaching,
      isTapering,
      weightLostKg,
      weightToGoKg,
      weightProgressPercent,
      recommendationAlert,
    }
  }, [currentMonth])

  return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>
}

export function useDemoData() {
  const ctx = useContext(DemoContext)
  if (!ctx) throw new Error('useDemoData must be used within DemoProvider')
  return ctx
}
