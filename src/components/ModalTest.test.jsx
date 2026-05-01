import { render, screen } from "@testing-library/react"
import Modal from "./Modal"
import userEvent from "@testing-library/user-event"

test("renders modal button", () => {
  render(<Modal />)
  const modalButton = screen.getByRole("button", { name: "Show modal" })
  expect(modalButton).toBeInTheDocument()
})

test("opens modal when button is clicked", () => {
  render(<Modal />)
  const modalButton = screen.getByRole("button", { name: "Show modal" })
  userEvent.click(modalButton)
  const modal = screen.getByRole("dialog")
  expect(modal).toBeInTheDocument()
})

test("modal UI elements should be visible when modal is open", () => {
  const MODAL_HEADING = "Modal Title"
  const MODAL_CONTENT =
    "One morning, when Gregor Samsa woke from troubled dreams, he found himself transformed in his bed into a horrible vermin. He lay on his armour-like back, and if he lifted his head a little he could see his brown belly, slightly domed and divided by arches into stiff sections."

  render(<Modal />)
  const modalButton = screen.getByRole("button", { name: "Show modal" })
  userEvent.click(modalButton)
  const modal = screen.getByRole("dialog")
  expect(modal).toHaveTextContent(MODAL_HEADING)
  expect(modal).toHaveTextContent(MODAL_CONTENT)
  expect(modal).toHaveTextContent("Close")
})

test("closes modal when close button is clicked", () => {
  render(<Modal />)
  const modalButton = screen.getByRole("button", { name: "Show modal" })
  userEvent.click(modalButton)
  const closeButton = screen.getByRole("button", { name: "Close" })
  userEvent.click(closeButton)
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
  expect(
    screen.getByRole("button", { name: "Show modal" })
  ).toBeInTheDocument()
})

test("show modal button is not visible when modal is open", () => {
  render(<Modal />)
  const modalButton = screen.getByRole("button", { name: "Show modal" })
  userEvent.click(modalButton)
  expect(modalButton).not.toBeVisible()
})
