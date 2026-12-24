import { Component } from "react";
import { RefreshCw, Home } from "lucide-react";

const CHUNK_RELOAD_KEY = "ts_chunk_reload_at";

// eslint-disable-next-line react-refresh/only-export-components
export function isChunkLoadError(error) {
  const msg = String(error?.message || error || "");
  return (
    /Failed to fetch dynamically imported module/i.test(msg) ||
    /Loading chunk [\w-]+ failed/i.test(msg) ||
    /Loading CSS chunk/i.test(msg) ||
    /Importing a module script failed/i.test(msg) ||
    /error loading dynamically imported module/i.test(msg) ||
    /text\/html/i.test(msg)
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function reloadOnceForChunkError() {
  try {
    const last = Number(sessionStorage.getItem(CHUNK_RELOAD_KEY) || "0");
    if (Date.now() - last > 10000) {
      sessionStorage.setItem(CHUNK_RELOAD_KEY, String(Date.now()));
      window.location.reload();
      return true;
    }
  } catch {
    window.location.reload();
    return true;
  }
  return false;
}

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    console.error("UI ErrorBoundary caught:", error, info);
    if (isChunkLoadError(error)) {
      reloadOnceForChunkError();
    }
  }

  componentDidUpdate(prevProps) {
    if (this.state.hasError && prevProps.resetKey !== this.props.resetKey) {
      this.setState({ hasError: false, error: null });
    }
  }

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <div className="min-h-[60vh] flex items-center justify-center px-6 py-16 bg-gradient-to-br from-white via-[#FDFCFF] to-[#F4EFFF]">
        <div className="max-w-md w-full rounded-[28px] bg-white border border-[#E4DBFE] p-8 text-center shadow-[0_18px_46px_-22px_rgba(64,51,185,0.22)]">
          <h2 className="text-2xl font-extrabold text-[#14102B] tracking-[-0.02em]">
            Something went wrong
          </h2>
          <p className="mt-2 text-sm text-[#5A5478] leading-relaxed">
            A quick refresh usually fixes this right away.
          </p>
          <div className="mt-6 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#6D28D9] to-[#6254E8] text-white text-sm font-bold cursor-pointer hover:opacity-95 transition"
            >
              <RefreshCw className="w-4 h-4" />
              Refresh
            </button>
            <a
              href="/"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-[#DFD5FE] text-[#14102B] text-sm font-bold hover:border-[#6D28D9] transition"
            >
              <Home className="w-4 h-4" />
              Home
            </a>
          </div>
        </div>
      </div>
    );
  }
}
