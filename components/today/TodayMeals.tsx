'use client'
import { useState } from 'react'
import { useDemoData } from '@/context/DemoContext'
import { MEAL_PLAN } from '@/data/meal-plan'
import type { Meal } from '@/data/meal-plan'

const MEAL_ROWS = [
  { key: 'breakfast' as const, label: 'Breakfast', time: '7am',  dot: 'bg-amber-400' },
  { key: 'lunch'     as const, label: 'Lunch',     time: '1pm',  dot: 'bg-emerald-400' },
  { key: 'dinner'    as const, label: 'Dinner',    time: '7pm',  dot: 'bg-indigo-400' },
]

function MealSheet({ meal, label, onClose }: { meal: Meal; label: string; onClose: () => void }) {
  return (
    <>
      <div className="fixed inset-0 bg-black/30 z-50" onClick={onClose} />
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-white rounded-t-2xl px-5 pt-4 pb-8 shadow-xl max-w-lg mx-auto">
        <div className="w-10 h-1 bg-slate-200 rounded-full mx-auto mb-4" />
        <div className="flex items-center gap-2 mb-3">
          <span className="text-2xl">{meal.emoji}</span>
          <div>
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide">{label}</p>
            <h3 className="font-bold text-slate-900">{meal.name}</h3>
          </div>
          <span className="ml-auto text-sm font-medium text-slate-500 bg-slate-50 px-2 py-0.5 rounded-full">{meal.kcal} kcal</span>
        </div>
        <div className="space-y-2 mb-3">
          {meal.items.map((item, i) => (
            <div key={i} className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-slate-300 shrink-0" />
              <p className="text-sm text-slate-700">{item}</p>
            </div>
          ))}
        </div>
        <p className="text-xs text-slate-400 flex items-center gap-1">
          <span>✦</span><span>{meal.highlight}</span>
        </p>
      </div>
    </>
  )
}

export function TodayMeals() {
  const { currentMonth } = useDemoData()
  const dayIndex = currentMonth % MEAL_PLAN.length
  const meals = MEAL_PLAN[dayIndex]
  const [open, setOpen] = useState<'breakfast' | 'lunch' | 'dinner' | null>(null)
  const totalKcal = meals.breakfast.kcal + meals.lunch.kcal + meals.dinner.kcal

  return (
    <>
      <section className="mb-3">
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-4 pt-3.5 pb-2">
            <div className="flex items-center gap-2">
              <span className="text-base">🍽</span>
              <span className="font-semibold text-slate-900 text-sm">Eat</span>
            </div>
            <span className="text-xs text-slate-400">{totalKcal} kcal · goal 1,800</span>
          </div>
          <div className="divide-y divide-slate-50">
            {MEAL_ROWS.map(({ key, label, time, dot }) => {
              const meal = meals[key]
              return (
                <button
                  key={key}
                  onClick={() => setOpen(key)}
                  className="w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-slate-50 active:bg-slate-100 transition-colors"
                >
                  <div className={`w-2 h-2 rounded-full ${dot} shrink-0`} />
                  <div className="flex-1 min-w-0">
                    <span className="text-xs text-slate-400 mr-1.5">{time}</span>
                    <span className="text-sm font-medium text-slate-900">{meal.name}</span>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className="text-base">{meal.emoji}</span>
                    <span className="text-xs text-slate-400">{meal.kcal}</span>
                    <span className="text-slate-300 text-xs">›</span>
                  </div>
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {open && (
        <MealSheet
          meal={meals[open]}
          label={MEAL_ROWS.find(r => r.key === open)!.label}
          onClose={() => setOpen(null)}
        />
      )}
    </>
  )
}
