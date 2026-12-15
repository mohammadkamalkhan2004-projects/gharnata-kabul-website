import {
  Bridge,
  Calculator,
  ClipboardCheck,
  Fan,
  Hospital,
  Landmark,
  LandPlot,
  Leaf,
  Map as MapIcon,
  Mountain,
  Presentation,
  Sofa,
  TrainTrack,
  type LucideIcon,
} from 'lucide-react'

const icons: Record<string, LucideIcon> = {
  masterplan: MapIcon,
  hospital: Hospital,
  interior: Sofa,
  heritage: Landmark,
  exhibition: Presentation,
  rail: TrainTrack,
  bridge: Bridge,
  mep: Fan,
  survey: LandPlot,
  soil: Mountain,
  cost: Calculator,
  management: ClipboardCheck,
  environment: Leaf,
}

export function ServiceIcon({ name, className }: { name?: string | null; className?: string }) {
  const Icon = (name && icons[name]) || MapIcon
  return <Icon aria-hidden="true" strokeWidth={1.25} className={className} />
}
