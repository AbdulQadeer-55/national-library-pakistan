// Discover the homepage LCP image before the React bundle runs. Other routes
// do not download the panorama. Resolve against this script for subfolder hosting.
if (['', '#', '#/'].includes(window.location.hash)) {
  const script = document.currentScript
  if (script && script.src) {
    const base = new URL('../images/optimized/', script.src)
    const link = document.createElement('link')
    link.rel = 'preload'
    link.as = 'image'
    link.href = new URL('nlp-building-1440.webp', base).href
    link.setAttribute('imagesrcset', [768, 1440, 2172].map(width =>
      `${new URL(`nlp-building-${width}.webp`, base).href} ${width}w`).join(', '))
    link.setAttribute('imagesizes', '100vw')
    link.setAttribute('fetchpriority', 'high')
    document.head.appendChild(link)
  }
}
