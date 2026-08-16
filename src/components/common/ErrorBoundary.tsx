import React, { Component, ErrorInfo, ReactNode } from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';

interface Props {
  children?: ReactNode;
  fallback?: ReactNode;
  onReset?: () => void;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends React.Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    // Update state so the next render will show the fallback UI.
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error in component:', error, errorInfo);
  }

  private handleReset = () => {
    this.setState({ hasError: false, error: null });
    if (this.props.onReset) {
      this.props.onReset();
    } else {
      window.location.reload();
    }
  };

  public render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div className="flex flex-col items-center justify-center w-full min-h-[400px] p-8 text-center bg-white rounded-2xl border border-slate-200 m-4 shadow-sm">
          <div className="w-16 h-16 bg-red-50 text-red-600 flex items-center justify-center rounded-full mb-6">
            <AlertTriangle className="w-8 h-8" />
          </div>
          <h2 className="text-xl font-bold text-slate-900 font-heading mb-2">
            Rendering Error Detected
          </h2>
          <p className="text-sm text-slate-500 font-sans max-w-md mb-6">
            An unexpected error occurred while rendering this component. Our telemetry systems have logged the issue.
          </p>
          
          {this.state.error && (
            <div className="bg-slate-950 p-4 rounded-xl text-left w-full max-w-2xl overflow-x-auto mb-6">
              <code className="text-xs text-red-400 font-mono">
                {this.state.error.message}
              </code>
            </div>
          )}

          <button
            onClick={this.handleReset}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold transition-colors shadow-sm"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Reload Component</span>
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
