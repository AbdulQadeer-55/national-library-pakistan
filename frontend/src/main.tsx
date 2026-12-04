import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'

import '@fontsource-variable/cormorant-garamond'
import '@fontsource-variable/newsreader'
import '@fontsource-variable/manrope'
import '@fontsource/gulzar/400.css'
import '@fontsource/amiri/400.css'

import './styles/global.css'
import App from './App'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HashRouter>
      <App />
    </HashRouter>
  </StrictMode>,
)
