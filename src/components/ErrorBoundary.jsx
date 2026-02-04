// src/components/ErrorBoundary.jsx
import { useRouteError, isRouteErrorResponse } from "react-router";

export default function ErrorBoundary() {
  const error = useRouteError();

  // Handle different error types
  if (isRouteErrorResponse(error)) {
    // Router error responses (404, etc.)
    return (
      <div style={{
        padding: '40px',
        textAlign: 'center',
        color: 'red'
      }}>
        <h1>Error {error.status}</h1>
        <p style={{ fontSize: '18px', marginTop: '20px' }}>
          {error.statusText}
        </p>
        {error.data?.message && (
          <p style={{ color: '#666', marginTop: '10px' }}>
            {error.data.message}
          </p>
        )}
      </div>
    );
  }

  // Network or fetch errors
  if (error instanceof TypeError && error.message.includes('fetch')) {
    return (
      <div style={{
        padding: '40px',
        textAlign: 'center',
        color: 'red'
      }}>
        <h1>Network Error</h1>
        <p style={{ fontSize: '18px', marginTop: '20px' }}>
          Failed to connect to the server. Please check your internet connection.
        </p>
        <p style={{ color: '#666', marginTop: '10px' }}>
          {error.message}
        </p>
      </div>
    );
  }

  // Generic errors
  return (
    <div style={{
      padding: '40px',
      textAlign: 'center',
      color: 'red'
    }}>
      <h1>Oops! Something went wrong</h1>
      <p style={{ fontSize: '18px', marginTop: '20px' }}>
        {error?.message || "An unexpected error occurred"}
      </p>
      {error?.stack && (
        <details style={{ marginTop: '20px', textAlign: 'left', maxWidth: '800px', margin: '20px auto' }}>
          <summary style={{ cursor: 'pointer', color: '#666' }}>
            View error details
          </summary>
          <pre style={{ 
            background: '#f5f5f5', 
            padding: '15px', 
            borderRadius: '5px',
            overflow: 'auto',
            fontSize: '12px',
            color: '#333'
          }}>
            {error.stack}
          </pre>
        </details>
      )}
    </div>
  );
}
