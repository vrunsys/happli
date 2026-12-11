import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Home from './pages/Home.tsx'
import onBoardLayout from './layouts/onBoardLayout.tsx'
import {createBrowserRouter} from "react-router"
import {RouterProvider} from "react-router/dom"

const router = createBrowserRouter([
  {
    Component: onBoardLayout,
    children: [
{
    index: true,
    element: <Home/>
  }
    ]
  }
  
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
