import { flushSync } from 'react-dom'

// Native snapshots are limited to the calendar's named regions. Other browsers
// and visitors who reduce motion receive the same immediate state update.
export function transitionUpdate(update: () => void) {
  const start = document.startViewTransition?.bind(document)
  if (
    !start ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
    document.documentElement.dataset.motion === 'reduced'
  ) {
    update()
    return
  }
  start(() => flushSync(update)).finished.catch(() => {
    /* An interrupted snapshot does not interrupt the update. */
  })
}
