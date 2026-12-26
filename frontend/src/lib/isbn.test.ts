import { describe, expect, it } from 'vitest'
import { checkIsbn } from './isbn'

describe('checkIsbn', () => {
  it('accepts well-formed numbers and recognises Pakistan’s group', () => {
    expect(checkIsbn('978-969-0000-00-2')).toMatchObject({ valid: true, message: expect.stringContaining('Pakistan’s group') })
    expect(checkIsbn('978-0-306-40615-7')).toMatchObject({ valid: true, message: expect.stringContaining('outside') })
    expect(checkIsbn('0-8044-2957-X').valid).toBe(true)
  })
  it('explains what is wrong', () => {
    expect(checkIsbn('978-969-0000-00-3').message).toContain('check digit')
    expect(checkIsbn('12345').message).toContain('This has 5')
    expect(checkIsbn('97896900000a2').message).toContain('only digits')
  })
})
