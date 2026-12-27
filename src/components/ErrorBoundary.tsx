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
    console.error('Application error:', error, info.componentStack);
  }

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-[#050505] px-6 text-white">
          <div className="w-full max-w-md rounded-2xl border border-[#292929] bg-[#151515] p-8 text-center">
            <h1 className="font-[family-name:var(--font-display)] text-2xl font-bold text-white">
              Something went wrong
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#A3A3A3]">
              {this.state.message}
            </p>
            <button
              type="button"
              onClick={this.handleReload}
              className="mt-6 inline-flex min-h-11 items-center justify-center rounded-full bg-[#B8FF32] px-6 py-2.5 text-sm font-semibold text-[#050505] transition-colors hover:bg-[#D4FF78] cursor-pointer"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
