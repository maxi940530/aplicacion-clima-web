import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { WheaterApp } from './WheaterApp'
import '../styles/weatherStyles.css'
import icono from './icons8-clima-16.png'

const link = document.querySelector("link[rel~='icon']") || document.createElement('link')
link.rel = 'icon'
link.type = 'image/png'
link.href = icono
document.head.appendChild(link)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <WheaterApp />
  </StrictMode>,
)