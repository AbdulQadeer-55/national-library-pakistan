// Discover the homepage LCP image before the React bundle runs. Other routes
// do not download it. Resolve against this script for subfolder hosting.
if (['', '#', '#/'].includes(window.location.hash)) {
  const script = document.currentScript
  if (script && script.src) {
    const url = width => new URL(`../images/optimized/nlp-dusk-${width}.webp`, script.src).href
    const link = document.createElement('link')
    link.rel = 'preload'
    link.as = 'image'
    link.href = url(2172)
    link.setAttribute('imagesrcset', [800, 1400, 2172].map(width => `${url(width)} ${width}w`).join(', '))
    link.setAttribute('imagesizes', '100vw')
    link.setAttribute('fetchpriority', 'high')
    document.head.appendChild(link)
  }
}
