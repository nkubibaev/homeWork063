import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import { BrowserRouter } from "react-router-dom"
import './index.css'
import CssBaseline from "@mui/material/CssBaseline"

createRoot(document.getElementById('root')!).render(
    <BrowserRouter>
        <CssBaseline />
        <App />
    </BrowserRouter>

)
