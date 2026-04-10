import { cn } from '@/lib/utils'

interface AvatarProps {
  initials: string
  size?: 'sm' | 'md' | 'lg' | 'xl'
  color?: string
  className?: string
}

export function Avatar({ initials, size = 'md', color = 'bg-blue-600', className }: AvatarProps) {
  const sizes = { sm: 'h-7 w-7 text-xs', md: 'h-9 w-9 text-sm', lg: 'h-12 w-12 text-base', xl: 'h-16 w-16 text-xl' }
  return (
    <div className={cn('rounded-full flex items-center justify-center font-semibold text-white shrink-0', color, sizes[size], className)}>
      {initials}
    </div>
  )
}
