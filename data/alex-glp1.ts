import type { GLP1Record } from '@/types/health'

// Weekly dose schedule for Semaglutide (months 6–12)
// Month 6 = week 1, each month = ~4.3 weeks
const schedule = [
  // Initiation: 0.25mg for 4 weeks
  { week: 1,  month: 6,  doseMg: 0.25, phase: 'initiation' as const },
  { week: 2,  month: 6,  doseMg: 0.25, phase: 'initiation' as const },
  { week: 3,  month: 6,  doseMg: 0.25, phase: 'initiation' as const },
  { week: 4,  month: 6,  doseMg: 0.25, phase: 'initiation' as const },
  // Escalation: 0.5mg for 4 weeks
  { week: 5,  month: 7,  doseMg: 0.5,  phase: 'escalation' as const },
  { week: 6,  month: 7,  doseMg: 0.5,  phase: 'escalation' as const },
  { week: 7,  month: 7,  doseMg: 0.5,  phase: 'escalation' as const },
  { week: 8,  month: 7,  doseMg: 0.5,  phase: 'escalation' as const },
  // Escalation: 1mg for 4 weeks
  { week: 9,  month: 8,  doseMg: 1.0,  phase: 'escalation' as const },
  { week: 10, month: 8,  doseMg: 1.0,  phase: 'escalation' as const },
  { week: 11, month: 8,  doseMg: 1.0,  phase: 'escalation' as const },
  { week: 12, month: 8,  doseMg: 1.0,  phase: 'escalation' as const },
  // Maintenance: 1mg
  { week: 13, month: 9,  doseMg: 1.0,  phase: 'maintenance' as const },
  { week: 14, month: 9,  doseMg: 1.0,  phase: 'maintenance' as const },
  { week: 15, month: 9,  doseMg: 1.0,  phase: 'maintenance' as const },
  { week: 16, month: 9,  doseMg: 1.0,  phase: 'maintenance' as const },
  { week: 17, month: 10, doseMg: 1.0,  phase: 'maintenance' as const },
  { week: 18, month: 10, doseMg: 1.0,  phase: 'maintenance' as const },
  { week: 19, month: 10, doseMg: 1.0,  phase: 'maintenance' as const },
  { week: 20, month: 10, doseMg: 1.0,  phase: 'maintenance' as const },
  // Tapering: 1mg → 0.5mg → 0.25mg → 0
  { week: 21, month: 10, doseMg: 0.75, phase: 'tapering' as const },
  { week: 22, month: 11, doseMg: 0.5,  phase: 'tapering' as const },
  { week: 23, month: 11, doseMg: 0.5,  phase: 'tapering' as const },
  { week: 24, month: 11, doseMg: 0.25, phase: 'tapering' as const },
  { week: 25, month: 11, doseMg: 0.25, phase: 'tapering' as const },
  { week: 26, month: 12, doseMg: 0.1,  phase: 'tapering' as const },
  { week: 27, month: 12, doseMg: 0.0,  phase: 'completed' as const },
]

export const alexGlp1: GLP1Record = {
  medication: 'Semaglutide',
  brand: 'Ozempic',
  startMonth: 6,
  startDoseMg: 0.25,
  maxDoseMg: 1.0,
  currentDoseMg: 0.25,
  taperStartMonth: 10,
  projectedEndMonth: 12,
  weeklySchedule: schedule,
  sideEffects: [
    'Mild nausea (week 1–2, resolved)',
    'Reduced appetite (ongoing, therapeutic)',
    'Occasional fatigue at dose escalation',
  ],
  requiresCoaching: true,
  injectionDay: 'Sunday',
}
