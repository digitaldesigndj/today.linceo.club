import React from "react"
import { Link } from "react-router-dom"
import { useMachine } from "@xstate/react"
import Layout from "src/components/Layout"
import Seo from "src/components/Seo"
import fetchMachineFactory from "src/machines/fetch"

const APP_BACKEND_URL = import.meta.env.VITE_APP_BACKEND_URL

const BackendLoginProviders: React.FC<{ backendUrl: string }> = ({
  backendUrl,
}) => {
  const [fetchState] = useMachine(
    fetchMachineFactory(`${backendUrl}/users-permissions/providers`, {})
  )

  return (
    <ul>
      {fetchState.value === "ready" && fetchState.context.response ? (
        Object.keys(fetchState.context.response).map((key, index) => {
          const provider = fetchState.context.response?.[key]
          if (!provider?.enabled) return null
          return (
            <li key={index}>
              <a href={`${backendUrl}/connect/${key}`}>{key}</a>
            </li>
          )
        })
      ) : fetchState.value === "error" ? (
        <li>Auth backend unavailable ({fetchState.context.error})</li>
      ) : (
        <li>Loading...</li>
      )}
    </ul>
  )
}

const LoginPage: React.FC = () => {
  return (
    <Layout pageInfo={{ pageName: "login" }}>
      <Seo title="Login" />
      <div className="p-5">
        <h1>Welcome!</h1>
        {APP_BACKEND_URL ? (
          <>
            <p>
              Please choose a provider, each provider will be/create a unique
              profile.
            </p>
            <BackendLoginProviders backendUrl={APP_BACKEND_URL} />
          </>
        ) : (
          <p>
            Sign-in is disabled because this site runs without a backend.{" "}
            <Link to="/">Return home</Link>.
          </p>
        )}
      </div>
    </Layout>
  )
}

export default LoginPage
