import React from "react"
import ReactDOM from "react-dom/client"
import { BrowserRouter } from "react-router-dom"
import "src/styles/style.scss"
import { XStateProvider } from "src/store"
import App from "src/App"

if (typeof navigator !== "undefined" && "serviceWorker" in navigator) {
  navigator.serviceWorker.getRegistrations().then(registrations => {
    registrations.forEach(registration => {
      registration.unregister()
    })
  })
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <XStateProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </XStateProvider>
  </React.StrictMode>
)
