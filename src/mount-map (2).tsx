import React from 'react'
import ReactDOM from 'react-dom/client'
import { LocationMap } from './components/ui/expand-map'
import './index.css'

const rootElement = document.getElementById('location-map-root')
if (rootElement) {
  ReactDOM.createRoot(rootElement).render(
    <React.StrictMode>
      <LocationMap 
        location="League City, TX" 
        coordinates="203 W. League City Parkway, 77573"
      />
    </React.StrictMode>
  )
}
