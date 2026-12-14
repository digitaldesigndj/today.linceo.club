import { Machine, assign } from "xstate"

export interface FetchContext {
  url: string
  options: RequestInit
  response: Record<string, { enabled?: boolean }> | null
  error: string | null
}

const doFetch = (url: string, options: RequestInit) => {
  return fetch(url, options)
    .then(res => {
      if (res.status !== 200) {
        throw new Error(
          `Couldn't talk to the Strapi API. Status: ${res.status}`
        )
      }
      return res.json()
    })
}

const fetchMachineFactory = (url: string, options?: RequestInit) =>
  Machine<FetchContext>(
    {
      id: "fetchMachine",
      initial: "loading",
      context: {
        url,
        options: options || {},
        response: null,
        error: null,
      },
      states: {
        loading: {
          invoke: {
            id: "doFetch",
            src: context => doFetch(context.url, context.options),
            onDone: {
              target: "ready",
              actions: assign({
                response: (_context, event) => event.data,
              }),
            },
            onError: {
              target: "error",
              actions: assign({
                error: (_context, event) =>
                  event.data?.message || "Request failed",
              }),
            },
          },
        },
        ready: {},
        error: {},
      },
    },
    {
      actions: {},
    }
  )

export default fetchMachineFactory
