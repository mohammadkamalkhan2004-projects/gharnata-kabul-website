import { describe, expect, it } from 'vitest'
import { imageSrc } from '@/lib/imageSrc'

describe('imageSrc', () => {
  it('turns a full address of an uploaded file into a site path', () => {
    expect(imageSrc('http://localhost:3000/api/media/file/slide-1.jpg')).toBe('/api/media/file/slide-1.jpg')
    expect(imageSrc('https://gharnata-kabul.vercel.app/api/media/file/a%20b.jpg?v=2')).toBe('/api/media/file/a%20b.jpg?v=2')
  })
  it('keeps a site path as it is', () => {
    expect(imageSrc('/api/media/file/slide-1.jpg')).toBe('/api/media/file/slide-1.jpg')
  })
  it('keeps files stored elsewhere (cloud storage) as they are', () => {
    expect(imageSrc('https://files.example.com/media/slide-1.jpg')).toBe('https://files.example.com/media/slide-1.jpg')
  })
})
