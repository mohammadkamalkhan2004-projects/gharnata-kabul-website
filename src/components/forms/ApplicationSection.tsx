import type { Locale } from '@/i18n/routing'
import { ApplicationForm } from './ApplicationForm'

export function ApplicationSection({ job }: { locale: Locale; job?: { id: number; title: string } }) {
  return <ApplicationForm job={job} />
}
