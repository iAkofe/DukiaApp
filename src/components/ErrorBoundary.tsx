import { Component, ErrorInfo, ReactNode } from 'react';
import { Link } from 'react-router-dom';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  message?: string;
}

export default class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, message: error.message };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    // In a real app this would report to an error-tracking service.
    console.error('Uncaught error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
          <h1 className="text-2xl font-bold text-ink mb-2">Something went wrong</h1>
          <p className="text-muted mb-6 max-w-md">
            An unexpected error occurred. Please try reloading the page.
          </p>
          <div className="flex gap-3">
            <button
              onClick={() => window.location.reload()}
              className="px-6 py-2 bg-primary text-white rounded-sm hover:bg-primary/90"
            >
              Reload
            </button>
            <Link to="/" className="px-6 py-2 border border-primary text-primary rounded-sm hover:bg-primary/5">
              Go home
            </Link>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
