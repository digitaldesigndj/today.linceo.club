import React, { useContext, useEffect } from "react"
import { useLocation, useNavigate, useParams } from "react-router-dom"
import { store } from "src/store"

const APP_BACKEND_URL =
  import.meta.env.VITE_APP_BACKEND_URL || "http://localhost:1337"

const RedirectPage: React.FC = () => {
  const { providerName } = useParams<{ providerName: string }>()
  const location = useLocation()
  const navigate = useNavigate()
  const { state, send } = useContext(store)

  const loginURL = `${APP_BACKEND_URL}/auth/${providerName}/callback${location.search}`

  useEffect(() => {
    send({ type: "LOGIN", loginURL })
  }, [send, loginURL])

  useEffect(() => {
    if (state.value === "active") {
      const timer = setTimeout(() => {
        navigate("/")
      }, 500)
      return () => clearTimeout(timer)
    }
  }, [state.value, navigate])

  return (
    <div className="p-5">
      {state.value !== "active" && <p>Loading...</p>}
      {state.value === "active" && <p>Redirecting...</p>}
    </div>
  )
}

export default RedirectPage
