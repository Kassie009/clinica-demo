// Entrada de SSG: renderiza a HTML estático las páginas públicas del sitio.
// El tablero NO se prerendereiza (va detrás de login y no debe indexarse).

import { renderToString } from 'react-dom/server'
import { MemoryRouter } from 'react-router-dom'
import App from './App'
import { LanguageProvider } from './i18n'
import { AuthProvider } from './store/AuthStore'
import { StoreProvider } from './store/AppStore'

export function render(url) {
  return renderToString(
    <MemoryRouter initialEntries={[url]}>
      <LanguageProvider>
        <AuthProvider>
          <StoreProvider>
            <App />
          </StoreProvider>
        </AuthProvider>
      </LanguageProvider>
    </MemoryRouter>,
  )
}
