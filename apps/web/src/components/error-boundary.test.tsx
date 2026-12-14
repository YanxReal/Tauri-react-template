import { act, fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { AppProviders } from "./app-providers"
import { ErrorBoundary } from "./error-boundary"

function Boom(): never {
  throw new Error("boom")
}

describe("ErrorBoundary", () => {
  it("renders children when nothing throws", () => {
    render(
      <ErrorBoundary>
        <span>safe</span>
      </ErrorBoundary>
    )

    expect(screen.getByText("safe")).toBeInTheDocument()
  })

  it("renders the fallback when a child throws", () => {
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => {})

    render(
      <ErrorBoundary>
        <Boom />
      </ErrorBoundary>
    )

    expect(screen.getByRole("alert")).toBeInTheDocument()
    expect(
      screen.getByRole("button", { name: /reload|recargar/i })
    ).toBeInTheDocument()
    consoleError.mockRestore()
  })

  it("catches a provider crash when it wraps AppProviders", () => {
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => {})

    render(
      <ErrorBoundary>
        <AppProviders>
          <Boom />
        </AppProviders>
      </ErrorBoundary>
    )

    expect(screen.getByRole("alert")).toBeInTheDocument()
    consoleError.mockRestore()
  })

  it("promotes an uncaught global error to the fallback", () => {
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => {})

    render(
      <ErrorBoundary>
        <span>safe</span>
      </ErrorBoundary>
    )

    act(() => {
      window.dispatchEvent(
        new ErrorEvent("error", { error: new Error("boom") })
      )
    })

    expect(screen.getByRole("alert")).toBeInTheDocument()
    consoleError.mockRestore()
  })

  it("recovers after Retry when the child stops throwing", () => {
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => {})
    let shouldThrow = true

    function Flaky() {
      if (shouldThrow) {
        shouldThrow = false
        throw new Error("boom")
      }
      return <span>recovered</span>
    }

    render(
      <ErrorBoundary>
        <Flaky />
      </ErrorBoundary>
    )

    fireEvent.click(
      screen.getByRole("button", { name: /try again|reintentar/i })
    )

    expect(screen.getByText("recovered")).toBeInTheDocument()
    consoleError.mockRestore()
  })
})
