import { describe, inject, it } from "vitest";

const baseUrl = inject("baseUrl");

describe("GET /api/v1/status (extra)", () => {
  it("responds without asserting anything", async () => {
    await fetch(`${baseUrl}/api/v1/status`);
  });
});
