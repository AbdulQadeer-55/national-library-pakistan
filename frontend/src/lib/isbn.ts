/** Checks the length and check digit of an ISBN-10 or ISBN-13. */
export function checkIsbn(input: string): { valid: boolean; message: string } {
  const digits = input.replace(/[\s-]/g, '').toUpperCase()
  if (!digits) return { valid: false, message: 'Type the number printed near the barcode.' }
  if (!/^\d*X?$/.test(digits)) return { valid: false, message: 'An ISBN has only digits, and sometimes a final X.' }
  if (digits.length !== 10 && digits.length !== 13)
    return { valid: false, message: `An ISBN has 10 or 13 digits. This has ${digits.length}.` }
  const values = [...digits].map((digit) => (digit === 'X' ? 10 : Number(digit)))
  const sum =
    digits.length === 13
      ? values.reduce((total, value, i) => total + value * (i % 2 ? 3 : 1), 0) % 10
      : values.reduce((total, value, i) => total + value * (10 - i), 0) % 11
  const valid = sum === 0 && !(digits.length === 13 && (digits.includes('X') || !/^97[89]/.test(digits)))
  if (!valid) return { valid, message: 'The check digit does not match. Look for a typing mistake.' }
  const local = digits.length === 13 ? digits.startsWith('978969') : digits.startsWith('969')
  return { valid, message: local ? 'Correctly formed, with Pakistan’s group number.' : 'Correctly formed. It belongs to a group outside Pakistan’s 969 range.' }
}
