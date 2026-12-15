'use client'

import { useRouter } from 'next/navigation'

/** Province drop-down that updates the URL; works as a plain GET form without JavaScript. */
export function ProvinceFilter({
  label,
  allLabel,
  options,
  value,
  sector,
}: {
  label: string
  allLabel: string
  options: { value: string; label: string }[]
  value?: string
  sector?: string
}) {
  const router = useRouter()
  return (
    <form method="get" className="flex items-center gap-3">
      {sector ? <input type="hidden" name="sector" value={sector} /> : null}
      <label htmlFor="province" className="text-sm text-muted">
        {label}
      </label>
      <select
        id="province"
        name="province"
        defaultValue={value ?? ''}
        onChange={(e) => {
          const params = new URLSearchParams()
          if (sector) params.set('sector', sector)
          if (e.target.value) params.set('province', e.target.value)
          const qs = params.toString()
          router.push(qs ? `?${qs}` : '?', { scroll: false })
        }}
        className="rounded-[2px] border border-line bg-surface px-3 py-2"
      >
        <option value="">{allLabel}</option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      <noscript>
        <button type="submit" className="border border-ink px-3 py-2 text-sm">
          OK
        </button>
      </noscript>
    </form>
  )
}
