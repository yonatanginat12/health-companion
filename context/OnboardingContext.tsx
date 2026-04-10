'use client'

import { createContext, useContext, useState, type ReactNode } from 'react'

interface OnboardingState {
  step: number
  uploadComplete: boolean
  connectedSystems: string[]
  connectedWearables: string[]
  profileData: {
    name: string
    age: string
    heightCm: string
    weightKg: string
    targetWeightKg: string
    activityLevel: string
    priorities: string[]
  }
}

interface OnboardingContextValue {
  state: OnboardingState
  setStep: (step: number) => void
  setUploadComplete: (v: boolean) => void
  addConnectedSystem: (id: string) => void
  addConnectedWearable: (id: string) => void
  updateProfileData: (data: Partial<OnboardingState['profileData']>) => void
  nextStep: () => void
  prevStep: () => void
}

const OnboardingContext = createContext<OnboardingContextValue | null>(null)

export function OnboardingProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<OnboardingState>({
    step: 1,
    uploadComplete: false,
    connectedSystems: [],
    connectedWearables: [],
    profileData: {
      name: 'Alex Johnson',
      age: '38',
      heightCm: '178',
      weightKg: '95',
      targetWeightKg: '75',
      activityLevel: 'sedentary',
      priorities: ['weight', 'cholesterol', 'blood_sugar'],
    },
  })

  const setStep = (step: number) => setState((s) => ({ ...s, step }))
  const setUploadComplete = (v: boolean) => setState((s) => ({ ...s, uploadComplete: v }))
  const addConnectedSystem = (id: string) =>
    setState((s) => ({ ...s, connectedSystems: [...new Set([...s.connectedSystems, id])] }))
  const addConnectedWearable = (id: string) =>
    setState((s) => ({ ...s, connectedWearables: [...new Set([...s.connectedWearables, id])] }))
  const updateProfileData = (data: Partial<OnboardingState['profileData']>) =>
    setState((s) => ({ ...s, profileData: { ...s.profileData, ...data } }))
  const nextStep = () => setState((s) => ({ ...s, step: Math.min(s.step + 1, 5) }))
  const prevStep = () => setState((s) => ({ ...s, step: Math.max(s.step - 1, 1) }))

  return (
    <OnboardingContext.Provider
      value={{ state, setStep, setUploadComplete, addConnectedSystem, addConnectedWearable, updateProfileData, nextStep, prevStep }}
    >
      {children}
    </OnboardingContext.Provider>
  )
}

export function useOnboarding() {
  const ctx = useContext(OnboardingContext)
  if (!ctx) throw new Error('useOnboarding must be used within OnboardingProvider')
  return ctx
}
