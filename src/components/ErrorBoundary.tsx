import React from 'react';
import { AlertTriangle, RefreshCw, Home } from 'lucide-react';

interface ErrorBoundaryProps {
  children: React.ReactNode;
  onResetHome?: () => void;
}

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends React.Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error: unknown): ErrorBoundaryState {
    const msg =
      error instanceof Error
        ? error.message
        : 'Error inesperado al renderizar la pantalla.';
    return { hasError: true, errorMessage: msg };
  }

  componentDidCatch(error: unknown, info: React.ErrorInfo): void {
    console.error('[ErrorBoundary]', error, info.componentStack);
  }

  private handleRecover = () => {
    this.setState({ hasError: false, errorMessage: '' });
    this.props.onResetHome?.();
  };

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <div className="min-h-[60vh] flex items-center justify-center p-4">
        <div className="max-w-md w-full rounded-xl border border-red-300 dark:border-red-800 bg-white dark:bg-slate-900 shadow-lg p-6 text-center space-y-4">
          <div className="mx-auto h-12 w-12 rounded-full bg-red-100 dark:bg-red-950/60 flex items-center justify-center text-red-600 dark:text-red-400">
            <AlertTriangle className="h-6 w-6" />
          </div>
          <div className="space-y-1">
            <h2 className="text-base font-extrabold text-slate-900 dark:text-slate-100">
              Ocurrió un problema en esta vista
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400 break-words">
              {this.state.errorMessage ||
                'Si estás sin conexión, intentá volver al inicio o recargar.'}
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
            {this.props.onResetHome && (
              <button
                type="button"
                onClick={this.handleRecover}
                className="px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 inline-flex items-center gap-1.5"
              >
                <Home className="h-3.5 w-3.5" />
                Volver al Inicio
              </button>
            )}
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-3.5 py-2 rounded-lg bg-[#1B5E91] hover:bg-[#154A73] text-white text-xs font-bold inline-flex items-center gap-1.5"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Recargar aplicación
            </button>
          </div>
        </div>
      </div>
    );
  }
}
