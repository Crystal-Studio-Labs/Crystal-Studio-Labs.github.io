import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Crystal Studio Labs UI error:', error, info);
  }

  private handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <main className="section">
          <div className="container" style={{ maxWidth: 620 }}>
            <div className="card" role="alert" style={{ padding: '2.25rem' }}>
              <p className="eyebrow">Unexpected error</p>
              <h1
                style={{
                  fontSize: 'clamp(1.6rem, 3vw, 2.2rem)',
                  letterSpacing: '-0.03em',
                  marginTop: '0.6rem'
                }}
              >
                Something interrupted this view.
              </h1>
              <p
                style={{
                  color: 'var(--text-secondary)',
                  marginTop: '0.85rem',
                  lineHeight: 1.65
                }}
              >
                Reload the page to restore the studio interface, or return to the home page.
              </p>
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '0.75rem',
                  marginTop: '1.5rem'
                }}
              >
                <button
                  type="button"
                  onClick={this.handleReload}
                  className="btn btn-primary"
                >
                  Reload page
                </button>
                <a href="/" className="btn btn-secondary">
                  Return home
                </a>
              </div>
            </div>
          </div>
        </main>
      );
    }

    return this.props.children;
  }
}
