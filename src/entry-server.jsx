import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App.jsx'

// Arma el HTML de la página al publicar, para que buscadores e IA
// (que muchas veces no ejecutan JavaScript) lean todo el contenido.
export function render() {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}
