import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router'
import { docs } from './config/docs'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        {docs.map(({ path, file }) => (
          <Route key={path} path={path} element={<App file={file} />} />
        ))}
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
