import type { Intervention } from '@/types/health'

export const alexInterventions: Intervention[] = [
  {
    id: 'int-coaching',
    type: 'coaching',
    name: 'Health Coaching (Dr. Sarah Chen)',
    startMonth: 3,
    reason: 'Sub-target weight progress at month 3 check-in. Professional guidance added.',
    requiresCoaching: false,
    description: 'Bi-weekly sessions with Dr. Sarah Chen to review progress, adjust plan, and provide accountability.',
  },
  {
    id: 'int-berberine',
    type: 'supplement',
    name: 'Berberine 500mg',
    startMonth: 3,
    dosage: '500mg × 3/day with meals',
    reason: 'Clinically proven to reduce LDL cholesterol and improve insulin sensitivity. Added when lifestyle alone was insufficient.',
    requiresCoaching: false,
    description: 'Natural alkaloid compound with clinical evidence for cholesterol reduction and glucose regulation.',
  },
  {
    id: 'int-omega3',
    type: 'supplement',
    name: 'Omega-3 Fish Oil 2g',
    startMonth: 3,
    dosage: '2g EPA/DHA daily with dinner',
    reason: 'High triglycerides and LDL. Omega-3 at therapeutic dose reduces cardiovascular risk markers.',
    requiresCoaching: false,
    description: 'High-dose EPA/DHA to reduce triglycerides, inflammation, and cardiovascular risk.',
  },
  {
    id: 'int-glp1',
    type: 'glp1',
    name: 'Semaglutide (Ozempic)',
    startMonth: 6,
    endMonth: 12,
    dosage: '0.25mg → 1mg/week (subcutaneous injection)',
    reason: 'After 6 months, Alex was 6kg short of mid-point goal. GLP-1 therapy recommended to bridge the gap.',
    requiresCoaching: true,
    description: 'GLP-1 receptor agonist that reduces appetite, slows gastric emptying, and improves insulin response. Mandatory coaching required.',
  },
]
