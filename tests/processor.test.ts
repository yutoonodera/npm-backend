// tests/processor.test.ts
import { describe, it, expect } from "vitest"
import { add } from "../src/core/processor"

describe("add", () => {
  it("adds two numbers", () => {
    expect(add(2, 3)).toBe(5)
  })
})

