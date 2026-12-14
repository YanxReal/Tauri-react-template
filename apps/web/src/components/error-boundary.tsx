import { Button } from "@workspace/ui/components/button"
import * as React from "react"
import {
  useMacDragRegion,
  usePlatform,
  useWindowDragRegion,
} from "@/components/layout/native-chrome"
import { WindowControls } from "@/components/layout/window-controls"
import i18n from "@/i18n/config"

type ErrorBoundaryState = { hasError: boolean }

/**
 * Fallback UI. It MUST keep the window usable: on macOS the 52px top band
 * starts the manual overlay-titlebar drag, and on Windows/Linux the 44px
 * app-drawn titlebar keeps its `data-tauri-drag-region` / JS drag plus the
 * caption buttons. Without this the frameless window loses its only way to
 * move/close while the error screen is up.
 *
 * A function component is required: the class boundary cannot use hooks, and
 * `usePlatform`/`WindowControls` need them.
 */
function ErrorFallback({ onRetry }: { onRetry: () => void }) {
  const platform = usePlatform()
  const isMac = platform === "macos"
  const isWinLinux = platform === "windows" || platform === "linux"

  useMacDragRegion(isMac)
  useWindowDragRegion(isWinLinux)

  return (
    <div className="flex min-h-svh flex-col bg-background text-foreground">
      {(isMac || isWinLinux) && (
        <div
          className={`relative flex shrink-0 items-center border-b ${
            isMac ? "h-[52px]" : "h-11"
          }`}
          {...(isWinLinux ? { "data-tauri-drag-region": true } : {})}
        >
          {isWinLinux && (
            <>
              <div
                data-tauri-drag-region
                className="absolute inset-0"
                aria-hidden
              />
              <div className="relative z-10 flex min-w-0 flex-1 items-center justify-between px-4">
                <span className="truncate text-sm font-semibold">
                  {i18n.t("header.title")}
                </span>
                <WindowControls />
              </div>
            </>
          )}
        </div>
      )}

      <div
        role="alert"
        className="flex flex-1 flex-col items-center justify-center gap-3 p-8 text-center"
      >
        <h1 className="text-lg font-semibold">{i18n.t("error.title")}</h1>
        <p className="max-w-md text-sm text-muted-foreground">
          {i18n.t("error.body")}
        </p>
        <div className="flex flex-wrap justify-center gap-2">
          <Button onClick={onRetry}>{i18n.t("error.retry")}</Button>
          <Button variant="outline" onClick={() => window.location.reload()}>
            {i18n.t("error.reload")}
          </Button>
        </div>
      </div>
    </div>
  )
}

/**
 * Last-resort UI guard: a render error anywhere below unmounts the tree, so
 * without a boundary the user faces a blank window with no way back. It sits
 * ABOVE `AppProviders` (main.tsx) so a provider crash is caught too. The
 * fallback reads the shared i18n instance (class components cannot use hooks)
 * and reloads the webview.
 *
 * Render/lifecycle errors are caught by React; uncaught global errors and
 * promise rejections are promoted to the same screen. No toast system is
 * mounted: this is the single error surface.
 */
export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true }
  }

  componentDidMount() {
    window.addEventListener("error", this.handleGlobalError)
    window.addEventListener("unhandledrejection", this.handleGlobalRejection)
  }

  componentWillUnmount() {
    window.removeEventListener("error", this.handleGlobalError)
    window.removeEventListener("unhandledrejection", this.handleGlobalRejection)
  }

  componentDidCatch(error: unknown, info: React.ErrorInfo) {
    console.error("Unhandled UI error:", error, info.componentStack)
  }

  /** Ignore resource errors (`event.error` is null); promote real exceptions. */
  private handleGlobalError = (event: ErrorEvent) => {
    if (!event.error) return
    console.error("Unhandled global error:", event.error)
    this.setState({ hasError: true })
  }

  private handleGlobalRejection = (event: PromiseRejectionEvent) => {
    console.error("Unhandled promise rejection:", event.reason)
    this.setState({ hasError: true })
  }

  private handleRetry = () => this.setState({ hasError: false })

  render() {
    if (!this.state.hasError) {
      return this.props.children
    }

    return <ErrorFallback onRetry={this.handleRetry} />
  }
}
