import { Component, ErrorInfo, ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

function detectSavedLang(): 'ca' | 'es' {
  try {
    return localStorage.getItem('accio_lang_v1') === 'es' ? 'es' : 'ca';
  } catch {
    return 'ca';
  }
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public state: ErrorBoundaryState = { hasError: false };

  public static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  public componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('Claqueta ErrorBoundary caught an error:', error, info);
  }

  private handleRecover = (): void => {
    try {
      localStorage.removeItem('accio_active_match_v1');
    } catch {
      // Ignore storage errors
    }
    try {
      if (window.location.hash) {
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
      }
    } catch {
      // Ignore history errors
    }
    this.setState({ hasError: false });
  };

  public render(): ReactNode {
    if (!this.state.hasError) {
      return this.props.children;
    }

    const isEs = detectSavedLang() === 'es';

    return (
      <main
        className="main-stage"
        style={{
          minBlockSize: '100dvh',
          display: 'grid',
          placeItems: 'center',
          padding: 'var(--space-5)',
        }}
      >
        <section
          className="cinema-card cinema-card-gold stack-md text-center"
          role="alert"
          style={{ maxInlineSize: '560px', inlineSize: '100%' }}
        >
          <h1 style={{ color: 'var(--accent-gold)', fontSize: '2.2rem' }}>
            🎞️ {isEs ? '¡Corte imprevisto de bobina!' : 'Tall imprevist de bobina!'}
          </h1>
          <p className="text-secondary">
            {isEs
              ? 'Ha ocurrido un error inesperado al cargar la pantalla (por ejemplo, un enlace o código QR incompleto). Puedes volver al vestíbulo de forma segura.'
              : 'S’ha produït un error inesperat en carregar la pantalla (per exemple, un enllaç o codi QR incomplet). Pots tornar al vestíbul de manera segura.'}
          </p>
          <div className="row-wrap" style={{ justifyContent: 'center' }}>
            <button
              type="button"
              className="btn btn-primary btn-lg"
              data-tv-autofocus="true"
              onClick={this.handleRecover}
            >
              🎬 {isEs ? 'Volver al vestíbulo' : 'Tornar al vestíbul'}
            </button>
          </div>
        </section>
      </main>
    );
  }
}
