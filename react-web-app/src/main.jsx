import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { CarouselDemo } from './carousel/carousel.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CarouselDemo/>
  </StrictMode>,
)
