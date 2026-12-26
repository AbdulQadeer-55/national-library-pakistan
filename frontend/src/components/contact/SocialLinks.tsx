import { socialLinks } from '@/data/socialLinks'

function SocialIcon({ id }: { id: typeof socialLinks[number]['id'] }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
      {id === 'facebook' && <path fill="currentColor" d="M14 22v-9h3l.5-4H14V7c0-1.2.4-2 2-2h2V1.4A25 25 0 0 0 15 1c-3 0-5 1.8-5 5v3H7v4h3v9h4Z" />}
      {id === 'instagram' && <>
        <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" />
      </>}
      {id === 'youtube' && <>
        <rect x="2" y="5" width="20" height="14" rx="4" stroke="currentColor" strokeWidth="1.8" />
        <path d="m10 9 6 3-6 3V9Z" fill="currentColor" />
      </>}
      {id === 'x' && <path fill="currentColor" d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3L12 14.6 5.5 22H2.3l8.2-9.4L2.8 2h6.5l4.4 6.7L18.9 2ZM17.5 20h2L8.2 4H6l11.5 16Z" />}
    </svg>
  )
}

/** Icon links in the footer; named links elsewhere. */
export default function SocialLinks({ compact = false }: { compact?: boolean }) {
  return (
    <nav className={compact ? 'social' : 'social social-named'} aria-label="Follow the library">
      <ul>
        {socialLinks.map((social) => (
          <li key={social.id}>
            <a href={social.url} target="_blank" rel="noopener noreferrer" aria-label={`${social.name} (opens in a new tab)`}>
              <SocialIcon id={social.id} />
              {!compact && <span><strong>{social.name}</strong>{social.description}</span>}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
