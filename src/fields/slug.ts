import type { Field, FieldHook } from 'payload'

export function slugify(input: string): string {
  return input
    .toString()
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/&/g, ' ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80)
}

const formatSlug =
  (sourceField: string): FieldHook =>
  async ({ value, data, originalDoc, req, collection, operation }) => {
    const id = originalDoc?.id
    if (typeof value === 'string' && value.trim()) return slugify(value)
    if (operation === 'update' && originalDoc?.slug) return originalDoc.slug
    if (req.locale && req.locale !== 'en' && req.locale !== 'all') return value
    const source = data?.[sourceField] ?? originalDoc?.[sourceField]
    const raw = typeof source === 'string' ? source : (source?.en ?? '')
    const base = slugify(raw) || `item`
    if (!collection) return base
    // Ensure uniqueness within the collection.
    let candidate = base
    for (let i = 2; i < 100; i++) {
      const existing = await req.payload.find({
        collection: collection.slug as 'projects',
        where: { slug: { equals: candidate }, ...(id ? { id: { not_equals: id } } : {}) },
        limit: 1,
        depth: 0,
        draft: true,
        req,
        overrideAccess: true,
      })
      if (existing.totalDocs === 0) return candidate
      candidate = `${base}-${i}`
    }
    return `${base}-${Date.now()}`
  }

export const slugField = (sourceField = 'title'): Field => ({
  name: 'slug',
  type: 'text',
  index: true,
  unique: true,
  admin: {
    position: 'sidebar',
    description: 'Used in the page address. Leave empty to generate it from the English title.',
  },
  hooks: { beforeValidate: [formatSlug(sourceField)] },
})
