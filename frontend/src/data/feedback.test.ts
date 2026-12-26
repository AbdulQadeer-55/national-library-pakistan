import { expect, it } from 'vitest'
import php from '../../../backend/feedback/public/api/feedback.php?raw'
import { feedbackCategories, membershipCategory } from './feedback'

it('offers only feedback categories the server accepts', () => {
  const list = /\$categories=\[(.*?)\];/.exec(php)?.[1] ?? ''
  const accepted = [...list.matchAll(/'([^']+)'/g)].map((match) => match[1])
  expect(accepted).toEqual(expect.arrayContaining([...feedbackCategories, membershipCategory]))
})
