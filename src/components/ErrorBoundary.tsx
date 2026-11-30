import React, { Component, ErrorInfo, ReactNode } from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';
import { BRAND } from '../constants/brand';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error(`${BRAND.name} Application caught error:`, error, errorInfo);
  }

  private handleReset = () => {
    try {
      localStorage.removeItem('stylezhub_blogs_v1');
      localStorage.removeItem('stylezhub_news_v1');
    } catch {
      // ignore
    }
    this.setState({ hasError: false, error: null });
    window.location.reload();
  };

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen stylez-backdrop text-zinc-100 flex items-center justify-center p-4">
          <div className="glass-panel max-w-sm w-full rounded-2xl p-6 border border-zinc-800 text-center space-y-4 shadow-xl">
            <div className="w-12 h-12 rounded-xl bg-rose-950/50 border border-rose-500/25 text-rose-400 flex items-center justify-center mx-auto">
              <AlertCircle className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-heading text-lg font-extrabold text-white">
                Something went wrong
              </h2>
              <p className="text-xs sm:text-sm font-medium text-zinc-200 mt-1.5 leading-relaxed">
                An unexpected interface issue occurred on {BRAND.name}. Click below to restore your session.
              </p>
            </div>
            <button
              onClick={this.handleReset}
              className="w-full py-3 px-4 rounded-xl bg-orange-500 hover:bg-orange-400 text-zinc-950 text-xs sm:text-sm font-bold flex items-center justify-center gap-2 cursor-pointer transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Reload {BRAND.name}</span>
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
