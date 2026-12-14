import { Machine, assign } from "xstate"

export interface SessionUser {
  username?: string
  email?: string
  [key: string]: unknown
}

export interface SessionContext {
  loginURL: string | null
  user: SessionUser | null
  token: string | null
  error: string | null
}

export type SessionEvent =
  | { type: "LOGIN"; loginURL: string }
  | { type: "LOGOUT" }

const fetchStrapiLogin = (loginURL: string | null) => {
  if (!loginURL) {
    return Promise.reject(new Error("Missing login URL"))
  }
  return fetch(loginURL)
    .then(res => {
      if (res.status !== 200) {
        throw new Error(`Couldn't login to Strapi API. Status: ${res.status}`)
      }
      return res.json()
    })
}

const sessionMachineFactory = (
  loginURL: string | null,
  token: string | null,
  user: SessionUser | null
) =>
  Machine<SessionContext, any, SessionEvent>(
    {
      id: "userSession",
      initial: "static",
      context: {
        loginURL: loginURL || null,
        user: user || null,
        token: token || null,
        error: null,
      },
      states: {
        static: {
          always: [
            {
              target: "tryLogin",
              cond: "hasLoginURL",
            },
            {
              target: "active",
              cond: "hasToken",
            },
            { target: "inactive" },
          ],
        },
        inactive: {
          on: {
            LOGIN: {
              target: "tryLogin",
              actions: assign({
                loginURL: (_context, event) => event.loginURL,
              }),
            },
          },
        },
        tryLogin: {
          invoke: {
            id: "fetchStrapiLogin",
            src: context => fetchStrapiLogin(context.loginURL),
            onDone: {
              target: "active",
              actions: [
                (_context, event) => {
                  localStorage.setItem("user", JSON.stringify(event.data.user))
                  localStorage.setItem("token", event.data.jwt)
                },
                assign({
                  user: (_context, event) => event.data.user,
                  token: (_context, event) => event.data.jwt,
                }),
              ],
            },
            onError: {
              target: "loginFailure",
            },
          },
        },
        active: {
          on: {
            LOGOUT: {
              target: "inactive",
              actions: assign({
                loginURL: null,
                user: null,
                token: null,
                error: null,
              }),
            },
          },
        },
        loginFailure: {},
      },
    },
    {
      guards: {
        hasToken: context => context.token !== null,
        hasLoginURL: context => context.loginURL !== null,
      },
    }
  )

export default sessionMachineFactory
