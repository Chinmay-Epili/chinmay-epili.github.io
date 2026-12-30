import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false, message: '' };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error?.message || 'An unexpected rendering error occurred.',
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Portfolio render error:', error, info);
  }

  private handleReload = () => {
    window.location.reload();
  };

  private handleResetAndReload = () => {
    try {
      localStorage.removeItem('ce_portfolio_project_overrides_v1');
      localStorage.removeItem('ce_portfolio_case_study_overrides_v1');
      localStorage.removeItem('ce_portfolio_reels_v1');
      localStorage.removeItem('ce_portfolio_resume_summary_v1');
      localStorage.removeItem('ce_portfolio_contact_config_v1');
      localStorage.removeItem('ce_portfolio_messages_v1');
    } catch {
      // Ignore storage access errors
    }
    window.location.hash = '#/';
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-[#070910] px-6 text-slate-100">
          <div className="max-w-md rounded-2xl border border-slate-700/80 bg-[#0d1220] p-7 text-center shadow-2xl">
            <p className="font-mono text-xs tracking-[0.18em] text-cyan-300 uppercase">
              Chinmay Epili
            </p>
            <h1 className="mt-2 font-display text-2xl font-bold text-white">
              Something interrupted rendering
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              {this.state.message}
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={this.handleReload}
                className="min-h-[40px] rounded-xl bg-cyan-400 px-4 py-2 text-sm font-semibold text-[#06101b] hover:brightness-105"
              >
                Reload Page
              </button>
              <button
                type="button"
                onClick={this.handleResetAndReload}
                className="min-h-[40px] rounded-xl border border-slate-700 px-4 py-2 text-sm font-medium text-slate-200 hover:bg-slate-800"
              >
                Reset Local Edits
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
