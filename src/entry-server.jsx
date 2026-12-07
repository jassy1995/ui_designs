// Used only by the prerender build, never in the browser, so fast refresh doesn't apply.
/* eslint-disable react-refresh/only-export-components */
import React from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom/server'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import App from './App.jsx'

export function render(url) {
  const queryClient = new QueryClient();
  return renderToString(
    <React.StrictMode>
      <QueryClientProvider client={queryClient}>
        <StaticRouter location={url}>
          <App />
        </StaticRouter>
      </QueryClientProvider>
    </React.StrictMode>
  );
}

export { PAGES } from './site/company';
