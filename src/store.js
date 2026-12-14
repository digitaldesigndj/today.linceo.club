// store.js
import React, { createContext } from "react"
import sessionMachineFactory from "src/machines/session"
import { useMachine } from "@xstate/react"

const initialState = {}
const store = createContext(initialState)
const { Provider } = store

const XStateProvider = ({ children }) => {
  const isBrowser = typeof window !== "undefined"
  let parsedUser = null
  if (isBrowser) {
    try {
      parsedUser = JSON.parse(window.localStorage.getItem("user"))
    } catch {
      parsedUser = null
    }
  }
  const storage = {
    token: isBrowser ? window.localStorage.getItem("token") : null,
    user: parsedUser,
    loginURL: isBrowser ? window.localStorage.getItem("loginURL") : null,
  }
  const [state, send] = useMachine(
    sessionMachineFactory(storage.loginURL, storage.token, storage.user)
  )
  return <Provider value={{ state, send }}>{children}</Provider>
}

export { store, XStateProvider }
