import React, { useContext, useEffect } from "react"
import { Link, useLocation, useNavigate, useParams } from "react-router-dom"
import { store } from "src/store"

const APP_BACKEND_URL = import.meta.env.VITE_APP_BACKEND_URL

const RedirectPage: React.FC = () => {
  const { providerName } = useParams<{ providerName: string }>()
  const location = useLocation()
  const navigate = useNavigate()
  const { state, send } = useContext(store)

  useEffect(() => {
    if (!APP_BACKEND_URL) return
    const loginURL = `${APP_BACKEND_URL}/auth/${providerName}/callback${location.search}`
    send({ type: "LOGIN", loginURL })
  }, [send, providerName, location.search])

  useEffect(() => {
    if (state.value === "active") {
      const timer = setTimeout(() => {
        navigate("/")
      }, 500)
      return () => clearTimeout(timer)
    }
  }, [state.value, navigate])

  if (!APP_BACKEND_URL) {
    return (
      <div className="p-5">
        <p>
          Sign-in is disabled because this site runs without a backend.{" "}
          <Link to="/">Return home</Link>.
        </p>
      </div>
    )
  }

  return (
    <div className="p-5">
      {state.value !== "active" && <p>Loading...</p>}
      {state.value === "active" && <p>Redirecting...</p>}
    </div>
  )
}

export default RedirectPage
