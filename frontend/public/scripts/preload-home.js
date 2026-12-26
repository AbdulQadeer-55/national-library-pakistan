// Discover the homepage LCP image before the React bundle runs. Other routes
// do not download it. Resolve against this script for subfolder hosting.
if (['', '#', '#/'].includes(window.location.hash)) {
  const script = document.currentScript
  if (script && script.src) {
    const url = width => new URL(`../images/cultures/punjab-landmark-${width}.webp`, script.src).href
    const link = document.createElement('link')
    link.rel = 'preload'
    link.as = 'image'
    link.href = url(2400)
    link.setAttribute('imagesrcset', [640, 1400, 2400].map(width => `${url(width)} ${width}w`).join(', '))
    link.setAttribute('imagesizes', '100vw')
    link.setAttribute('fetchpriority', 'high')
    document.head.appendChild(link)
  }
}
