import { Component } from "react";

/**
 * Shows a short message instead of a blank site when a page throws while
 * rendering (including a lazy chunk that fails to download). It resets when
 * `resetKey` changes, so navigating away recovers.
 */
class ErrorBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error) {
    console.error(error);
    window.gtag?.("event", "exception", {
      description: String(error?.message ?? error),
      fatal: false,
    });
  }

  componentDidUpdate(previous) {
    if (this.state.failed && previous.resetKey !== this.props.resetKey) {
      this.setState({ failed: false });
    }
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div role="alert" className="mt-[192px] flex min-h-[40vh] flex-col items-center gap-5 px-4 text-center text-white">
        <p className="text-2xl">Something went wrong on this page.</p>
        <button
          type="button"
          className="cursor-pointer rounded-lg border border-white/40 px-5 py-3"
          onClick={() => window.location.reload()}
        >
          Reload
        </button>
      </div>
    );
  }
}

export default ErrorBoundary;
