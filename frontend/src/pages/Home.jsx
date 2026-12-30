import { useEffect, useState } from 'react';
import AppGrid from '../components/AppGrid.jsx';
import { fetchApps } from '../services/app.service.js';

export default function Home() {
  const [state, setState] = useState({ status: 'loading', apps: [] });

  useEffect(() => {
    const controller = new AbortController();
    fetchApps(controller.signal)
      .then((apps) => setState({ status: 'ready', apps }))
      .catch(() => { if (!controller.signal.aborted) setState({ status: 'error', apps: [] }); });
    return () => controller.abort();
  }, []);

  return (
    <main className="mx-auto max-w-5xl px-5 py-12 sm:py-20">
      <h1 className="text-5xl font-bold">list</h1>
      <p className="mt-2 mb-10 opacity-70">My applications, websites and projects.</p>
      {state.status === 'loading' && <p role="status">Loading applications…</p>}
      {state.status === 'error' && <p role="alert">Couldn’t load the list. Check that the API is running, then refresh.</p>}
      {state.status === 'ready' && (state.apps.length
        ? <AppGrid apps={state.apps} />
        : <p>No applications yet. Add one to listweb.md, then refresh.</p>)}
    </main>
  );
}
