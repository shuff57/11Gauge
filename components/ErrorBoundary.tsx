import React, { Component, ReactNode } from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';

interface Props {
  children: ReactNode;
}

export class ErrorBoundary extends Component<Props, { hasError: boolean }> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (!this.state.hasError) return this.props.children;

    return (
      <main className="min-h-dvh flex items-center justify-center p-4 bg-zinc-950 text-zinc-100">
        <div className="max-w-md rounded-xl border border-zinc-700 bg-zinc-900 p-6">
          <div role="alert">
            <AlertCircle aria-hidden="true" className="mb-4 text-red-400" />
            <h1 className="text-xl font-semibold">11GAUGE ran into a problem</h1>
            <p className="mt-2 text-zinc-300">
              Reload the page to restart the workspace. You may need to select your media again.
            </p>
          </div>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-3 text-white hover:bg-blue-700"
          >
            <RefreshCw aria-hidden="true" size={18} />
            Reload page
          </button>
        </div>
      </main>
    );
  }
}
