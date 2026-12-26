/** Published reading hours, compared with the present time in Islamabad. */
export function readingStatus(now = new Date()) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Karachi', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
  }).formatToParts(now)
  const get = (type: string) => parts.find((part) => part.type === type)?.value ?? ''
  const day = get('weekday')
  const minutes = Number(get('hour')) * 60 + Number(get('minute'))
  if (day === 'Sun') return { open: false, text: 'Closed today, opens Monday at 8 AM' }
  if (minutes < 480) return { open: false, text: 'Opens today at 8 AM' }
  if (minutes >= 1260)
    return { open: false, text: day === 'Sat' ? 'Closed, opens Monday at 8 AM' : 'Closed, opens tomorrow at 8 AM' }
  const [from, to, back] = day === 'Fri' ? [750, 840, '2 PM'] : [780, 810, '1:30 PM']
  if (minutes >= from && minutes < Number(to)) return { open: false, text: `On a break until ${back}` }
  return { open: true, text: 'Usually open now, until 9 PM' }
}
export default function OpenStatus() {
  const { open, text } = readingStatus()
  return <p className="open-status" data-open={open}>{text}</p>
}
