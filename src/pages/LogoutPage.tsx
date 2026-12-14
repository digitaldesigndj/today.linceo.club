import React, { useContext, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { store } from "src/store"
import Seo from "src/components/Seo"

const LogoutPage: React.FC = () => {
  const navigate = useNavigate()
  const { send } = useContext(store)

  useEffect(() => {
    window.localStorage.clear()
    send("LOGOUT")
    const timer = setTimeout(() => {
      navigate("/")
    }, 500)
    return () => clearTimeout(timer)
  }, [send, navigate])

  return (
    <>
      <Seo title="Logout" />
      <div className="p-5">
        <h1>Goodbye!</h1>
        <p>See you next time.</p>
      </div>
    </>
  )
}

export default LogoutPage
