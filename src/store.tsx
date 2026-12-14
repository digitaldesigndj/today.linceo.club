import React, { createContext, useMemo } from "react"
import { useMachine } from "@xstate/react"
import sessionMachineFactory, { SessionUser } from "src/machines/session"

interface StoreValue {
  state: any
  send: (event: any) => void
}

const store = createContext<StoreValue>({
  state: { value: "inactive", context: {} },
  send: () => {},
})

const { Provider } = store

export const XStateProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const machine = useMemo(() => {
    const isBrowser = typeof window !== "undefined"
    let parsedUser: SessionUser | null = null
    if (isBrowser) {
      try {
        const raw = window.localStorage.getItem("user")
        parsedUser = raw ? (JSON.parse(raw) as SessionUser) : null
      } catch {
        parsedUser = null
      }
    }
    const token = isBrowser ? window.localStorage.getItem("token") : null
    const loginURL = isBrowser ? window.localStorage.getItem("loginURL") : null
    return sessionMachineFactory(loginURL, token, parsedUser)
  }, [])

  const [state, send] = useMachine(machine)

  return <Provider value={{ state, send }}>{children}</Provider>
}

export { store }
