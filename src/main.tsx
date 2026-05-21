import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { GoogleOAuthProvider } from "@react-oauth/google";

    import { BrowserRouter } from "react-router-dom";
    import { AppProvider } from './Context/AppContext.tsx'


import App from './App.tsx'

createRoot(document.getElementById('root')!).render(

<GoogleOAuthProvider clientId="1016503521078-u96h69e54brpct6htbft5qn9a0nm9q5j.apps.googleusercontent.com">
      <BrowserRouter>
        <AppProvider>
          <App />
        </AppProvider>
      </BrowserRouter>
    </GoogleOAuthProvider>
)
