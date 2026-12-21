import { render, screen } from "@testing-library/react"
import { describe, it, expect } from "vitest"

// component imports
import Avatar from "@/components/Avatar"

describe("Avatar", () => {
  it("shows the first letter of the name, uppercased", () => {
    render(<Avatar name="alice" />)

    expect(screen.getByRole("img", { name: "alice" })).toHaveTextContent(/^A$/)
  })

  it("shows the first two uppercase letters of a PascalCase name", () => {
    render(<Avatar name="PocketHeistCrew" />)

    expect(screen.getByRole("img")).toHaveTextContent(/^PH$/)
  })

  it("shows one letter for an all-caps name", () => {
    render(<Avatar name="BOB" />)

    expect(screen.getByRole("img")).toHaveTextContent(/^B$/)
  })
})
