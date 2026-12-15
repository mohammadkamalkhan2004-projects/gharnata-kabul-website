import { GirihPattern } from './art/GirihPattern'
import { cn } from '@/lib/cn'

/** Shown wherever a photograph has not been uploaded yet. */
export function ImagePlaceholder({ label, className }: { label: string; className?: string }) {
  return (
    <div
      data-testid="image-placeholder"
      className={cn('relative isolate flex items-end overflow-hidden bg-stone text-brand', className)}
    >
      <GirihPattern className="absolute inset-0 -z-10" strokeOpacity={0.22} tile={88} />
      <span className="m-4 bg-paper/90 px-2.5 py-1 text-xs text-muted">{label}</span>
    </div>
  )
}
