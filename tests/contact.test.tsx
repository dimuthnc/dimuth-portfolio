import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { afterEach, expect, it, vi } from "vitest"

afterEach(() => {
  vi.unstubAllEnvs()
  vi.unstubAllGlobals()
})

it("validates the Studio form and only clears the message after successful delivery", async () => {
  const endpoint = "https://example.org/form"
  vi.stubEnv("NEXT_PUBLIC_FORMSPREE_ENDPOINT", endpoint)
  const send = vi.fn().mockResolvedValueOnce({ ok: false, status: 500 }).mockResolvedValueOnce({ ok: true })
  vi.stubGlobal("fetch", send)
  const { ContactForm } = await import("@/components/contact-form")
  const user = userEvent.setup()
  render(<ContactForm />)
  const button = screen.getByRole("button", { name: "Send message" })
  await user.click(button)
  expect(send).not.toHaveBeenCalled()
  expect(screen.getByLabelText("Name")).toHaveAttribute("aria-invalid", "true")

  const message = screen.getByLabelText("Message")
  await user.type(screen.getByLabelText("Name"), "Reader")
  await user.type(screen.getByLabelText("Email"), "reader@example.org")
  await user.type(message, "A question about Kafka")
  await user.click(button)
  expect(send).toHaveBeenCalledWith(endpoint, expect.objectContaining({ method: "POST" }))
  expect(message).toHaveValue("A question about Kafka")
  await user.click(button)
  await waitFor(() => expect(message).toHaveValue(""))
})
