import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'

import '@fontsource-variable/playfair-display'
import '@fontsource-variable/inter'
import '@fontsource-variable/noto-nastaliq-urdu'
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
