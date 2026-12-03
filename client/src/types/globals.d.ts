// Google Analytics global, defined by the snippet in index.html.
interface Window {
  gtag?: (command: string, action: string, params?: Record<string, unknown>) => void;
}
