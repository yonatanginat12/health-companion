import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatKg(kg: number) {
  return `${kg.toFixed(1)} kg`
}

export function formatMgDl(v: number) {
  return `${Math.round(v)} mg/dL`
}

export function formatBP(systolic: number, diastolic: number) {
  return `${Math.round(systolic)}/${Math.round(diastolic)}`
}

export function getBiometricStatusColor(status: 'normal' | 'borderline' | 'high' | 'low') {
  switch (status) {
    case 'normal': return '#10b981'
    case 'borderline': return '#f59e0b'
    case 'high': return '#ef4444'
    case 'low': return '#3b82f6'
  }
}

export function getBiometricStatusLabel(status: 'normal' | 'borderline' | 'high' | 'low') {
  switch (status) {
    case 'normal': return 'Normal'
    case 'borderline': return 'Borderline'
    case 'high': return 'High'
    case 'low': return 'Low'
  }
}

export function getPhaseLabel(month: number): string {
  if (month < 3) return 'Foundation'
  if (month < 6) return 'Supplements'
  if (month < 10) return 'GLP-1 Therapy'
  if (month < 12) return 'GLP-1 Taper'
  return 'Maintenance'
}

export function monthToDate(startDate: string, month: number): string {
  const d = new Date(startDate)
  d.setMonth(d.getMonth() + month)
  return d.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
}
