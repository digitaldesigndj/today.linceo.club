import React from "react"
import ReactDOM from "react-dom/client"
import { BrowserRouter } from "react-router-dom"
import "src/styles/style.scss"
import { XStateProvider } from "src/store"
import App from "src/App"

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <XStateProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </XStateProvider>
  </React.StrictMode>
)
