// ── User Profile ─────────────────────────────────────────────────────────────
export interface UserProfile {
  id: string
  name: string
  age: number
  sex: 'male' | 'female' | 'other'
  heightCm: number
  startWeightKg: number
  currentWeightKg: number
  targetWeightKg: number
  bmi: number
  avatarInitials: string
  joinedAt: string
}

// ── Biometrics ────────────────────────────────────────────────────────────────
export type BiometricStatus = 'normal' | 'borderline' | 'high' | 'low'

export interface BiometricMarker {
  id: string
  name: string
  unit: string
  value: number
  referenceMin: number
  referenceMax: number
  status: BiometricStatus
  trend: 'improving' | 'stable' | 'worsening'
}

export interface BiometricSnapshot {
  month: number
  date: string
  weightKg: number
  cholesterolTotal: number
  cholesterolLDL: number
  cholesterolHDL: number
  glucoseFasting: number
  hba1c?: number
  systolicBP: number
  diastolicBP: number
  restingHeartRate?: number
}

// ── Goals ─────────────────────────────────────────────────────────────────────
export type GoalCategory = 'weight' | 'cholesterol' | 'glucose' | 'blood_pressure' | 'fitness' | 'habit'
export type GoalStatus = 'on_track' | 'at_risk' | 'achieved' | 'missed'

export interface Goal {
  id: string
  category: GoalCategory
  label: string
  targetValue: number
  targetUnit: string
  startValue: number
  worstValue: number
  currentValue: number
  deadline: string
  status: GoalStatus
  progressPercent: number
  description: string
}

// ── Plan ──────────────────────────────────────────────────────────────────────
export type PlanItemCategory = 'diet' | 'exercise' | 'sleep' | 'habit' | 'supplement' | 'medication'
export type PlanItemStatus = 'active' | 'completed' | 'paused' | 'upcoming'

export interface PlanItem {
  id: string
  category: PlanItemCategory
  title: string
  description: string
  frequency: string
  startMonth: number
  endMonth?: number
  status: PlanItemStatus
  isAIRecommended: boolean
  details?: string[]
}

// ── Timeline ──────────────────────────────────────────────────────────────────
export type PhaseType = 'lifestyle' | 'supplements' | 'glp1' | 'tapering' | 'maintenance'
export type EventType = 'checkin' | 'milestone' | 'intervention' | 'achievement' | 'session' | 'phase_change'
export type EventOutcome = 'positive' | 'concern' | 'intervention' | 'neutral'

export interface TimelinePhase {
  id: string
  type: PhaseType
  label: string
  startMonth: number
  endMonth: number
  colorFrom: string
  colorTo: string
  bgColor: string
  borderColor: string
  textColor: string
  accentHex: string
  description: string
  keyActions: string[]
}

export interface TimelineEvent {
  id: string
  month: number
  week?: number
  type: EventType
  title: string
  description: string
  outcome?: EventOutcome
  metrics?: Partial<BiometricSnapshot>
  linkedRecommendations?: string[]
  isKeyMoment: boolean
}

// ── Interventions ─────────────────────────────────────────────────────────────
export type InterventionType = 'supplement' | 'glp1' | 'coaching' | 'plan_adjustment'

export interface Intervention {
  id: string
  type: InterventionType
  name: string
  startMonth: number
  endMonth?: number
  dosage?: string
  reason: string
  requiresCoaching: boolean
  description: string
}

// ── Coaching ──────────────────────────────────────────────────────────────────
export type CoachSpecialty = 'nutrition' | 'fitness' | 'behavioral' | 'medical' | 'mindfulness'
export type SessionStatus = 'completed' | 'scheduled' | 'upcoming'
export type SessionType = 'initial' | 'check_in' | 'crisis' | 'milestone' | 'routine'

export interface Coach {
  id: string
  name: string
  title: string
  specialties: CoachSpecialty[]
  rating: number
  reviewCount: number
  bio: string
  certifications: string[]
  isRecommended: boolean
  yearsExp: number
}

export interface CoachingSession {
  id: string
  coachId: string
  month: number
  date: string
  status: SessionStatus
  type: SessionType
  notes?: string
  durationMin: number
  isMandatory: boolean
  agenda: string
}

// ── GLP-1 ─────────────────────────────────────────────────────────────────────
export interface GLP1DoseWeek {
  week: number
  month: number
  doseMg: number
  phase: 'initiation' | 'escalation' | 'maintenance' | 'tapering' | 'completed'
}

export interface GLP1Record {
  medication: string
  brand: string
  startMonth: number
  startDoseMg: number
  maxDoseMg: number
  currentDoseMg: number
  taperStartMonth: number
  projectedEndMonth: number
  weeklySchedule: GLP1DoseWeek[]
  sideEffects: string[]
  requiresCoaching: true
  injectionDay: string
}

// ── Chat ──────────────────────────────────────────────────────────────────────
export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: string
  context?: 'plan_building' | 'coaching' | 'check_in'
}

// ── Demo State ────────────────────────────────────────────────────────────────
export interface DemoState {
  profile: UserProfile
  currentMonth: number
  biometrics: BiometricSnapshot[]
  goals: Goal[]
  plan: PlanItem[]
  timeline: {
    phases: TimelinePhase[]
    events: TimelineEvent[]
  }
  interventions: Intervention[]
  coaching: {
    selectedCoachId: string
    sessions: CoachingSession[]
  }
  glp1: GLP1Record | null
  onboardingComplete: boolean
  onboardingStep: number
}
