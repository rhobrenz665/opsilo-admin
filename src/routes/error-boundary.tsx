import { useRouteError, isRouteErrorResponse } from 'react-router-dom'

export default function ErrorBoundary() {
  const error = useRouteError()

  if (isRouteErrorResponse(error)) {
    return (
      <section>
        <h1>{error.status} - {error.statusText}</h1>
        <p>{error.data}</p>
      </section>
    )
  }

  if (error instanceof Error) {
    return (
      <section>
        <h1>Unexpected Error</h1>
        <p>{error.message}</p>
      </section>
    )
  }

  return <h1>Unknown Error</h1>
}